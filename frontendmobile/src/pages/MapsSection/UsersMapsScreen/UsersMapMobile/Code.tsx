//FR Il affiche une carte avec des marqueurs représentant les emplacements des utilisateurs pour le mobile (FrameFigma023)
//EN designed for mobile applications. It displays a map with markers representing the locations of users (FrameFigma023)

//Import de React
import React, { useEffect, useState } from 'react';
import { View, PermissionsAndroid, Platform, Dimensions, Image, Text } from 'react-native';

//Import des API
import Geolocation, { GeolocationResponse } from '@react-native-community/geolocation';
import MapView, { Marker, Region } from 'react-native-maps';
import { Clusterer } from 'react-native-clusterer';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';

//Import Redux et Types
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import {User} from '../../../../redux/Features/Users/userTypes';

//Import services
import { userServices } from '../../../../services/user/UserServices'

//Import Styles (Android & Ios)
import StylesAndroid from "./../Styles/Android";
import StylesIos from "./../Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};
const styles = getStyles();

const MAP_DIMENSIONS = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
};

const DEFAULT_OPTIONS = {
  radius: 20, // distance de regroupement
  minPoints: 2, // nombre minimum pour former un cluster
};

interface UserMarker {
  type: 'Feature';
  geometry: {
    type: 'Point'; 
    coordinates: [number, number]; 
  };
  properties: {
    id: string;
    image: string | undefined;
    userName: string;
    cluster: boolean;
    cluster_id?: number; 
    point_count?: number;
  };
}

const MapsMobileUser = () => {
  const { user, users } = useSelector((state: RootState) => state.user);
  const [locationGranted, setLocationGranted] = useState<boolean>(false); //useState qui permet de savoir si l'utilisateur à partager sa position avec l'application ou non
  const { translations } = useSelector((state: RootState) => state.language);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const [markers, setMarkers] = useState<UserMarker[]>([]);
  const mapRef = React.useRef<MapView>(null);

  const [region, setRegion] = useState<Region>({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  }); // Centre de Paris par default 

  const hashStringToNumber = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const chr = str.charCodeAt(i);
      hash = (hash << 5) - hash + chr;
      hash |= 0;
    }
    return Math.abs(hash);
  };

  // fonction qui permet d'obtenir un décalage selon l'id (pas aléatoire donc plus sécurisé)
  const getOffsetFromId = (id: string): { latOffset: number; lngOffset: number } => { 
    const hash = hashStringToNumber(id);
    const latNorm = (hash % 1000) / 1000;
    const lngNorm = ((((hash / 1000) | 0) % 1000)) / 1000;
    const minOffsetKm = 0.5;
    const maxOffsetKm = 1.0;
    const kmToDeg = 1 / 111;
    const latOffset = (latNorm * (maxOffsetKm - minOffsetKm) + minOffsetKm) * kmToDeg * (latNorm < 0.5 ? -1 : 1);
    const lngOffset = (lngNorm * (maxOffsetKm - minOffsetKm) + minOffsetKm) * kmToDeg * (lngNorm < 0.5 ? -1 : 1);
    return { latOffset, lngOffset };
  };


  useEffect(() => {
    // On convertit les utilisateurs en format GeoJSON-like pour Clusterer
    const userMarkers : UserMarker[] = users 
      .filter(u =>
        u._id !== user._id // on affiche pas l'utilisateur actuel (il est affiché séparement)
        && !u.blockList?.includes(user._id) // on affiche pas un utilisateur si l'utilisateur actuel s'est fait bloqué par lui
        && u.profile.location?.coordinates // Si il n'a pas de coordonnée (pour les anciens comptes, les nouveaux on toujours une coordonné lors de la création)
        && (u.profile.locationType === "approximate" || u.profile.locationType === "exact") // comme les coordonnée (approximate par default)
      )
      .map(u => {
        let [lng, lat] = u.profile.location?.coordinates as number[];
        if(!user.friends?.includes(u._id)){ // ajuste la position avec un decalage si l'utilisateur n'est pas ami avec l'utilisateur actuel
          const { latOffset, lngOffset } = getOffsetFromId(u._id);
          lat += latOffset;
          lng += lngOffset;
        }
        return {
          type: 'Feature' as const,
          geometry: {
            type: 'Point' as const,
            coordinates: [lng, lat] as [number, number],
          },
          properties: {
            id: u._id,
            image: u.profile.mainProfileImageUrl,
            userName: u.basicInfo.pseudo,
            cluster: false,
          },
        }
      }).filter(Boolean);

    setMarkers(userMarkers);
  }, [users]);

  const requestLocationPermission = async (): Promise<boolean> => {
    if (Platform.OS === 'ios') {
      Geolocation.requestAuthorization();
      return true;
    } else if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location.',
          buttonPositive: 'OK',
          buttonNegative: 'Cancel',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return false;
  };

  const getCurrentPosition = () => {
    Geolocation.getCurrentPosition(
      (position: GeolocationResponse) => {
        const {latitude, longitude} = position.coords
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
        // On actualise la position de l'utilisateur dans la bdd
        if (user.profile.locationType === 'exact') {
          const updatedUser : User = {...user,
            location : {
              type : "exact", 
              coordinates : [latitude,longitude]
            }
          }
          userServices.updateUser(user._id, updatedUser)
        }else{
          const updatedUser : User = {...user, 
            locationType : "approximate",
            location : {
              type : "approximate", 
              coordinates : [latitude + (Math.random() - 0.5) * 0.02,longitude + (Math.random() - 0.5) * 0.02] // on décale aléatoirement
            }
          }
          userServices.updateUser(user._id, updatedUser)
        }
      },
      (error:unknown) => console.warn(error), 
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
    );
  };

  useEffect(() => {
    requestLocationPermission().then(granted => {
      setLocationGranted(granted); // On actualise le useState
      if (granted) { // Si la position est accordé
        getCurrentPosition();
      }
    });
  }, []);

  const UserMarker = () => { // Marker de l'utilisateur actuel
    if (!user.profile.location?.coordinates || user.profile.location.coordinates.length < 2) return null;

    const [longitude, latitude] = user.profile.location.coordinates;
    // On affiche un point bleu de là où on se situe sur la Maps 
    return (
      <Marker coordinate={{ latitude, longitude }} title={translations.JsonMapsScreen.JsonYouAreHere}>
        <View style={styles.userMarker}/>
      </Marker>
    )
  }

  const handleMemberPress = (userId : string) => {
    navigation.navigate('ProfileScreen', { userId });
  };

  return (
    <View style={styles.container}>
      <MapView
        style={MAP_DIMENSIONS}
        onRegionChangeComplete={setRegion}
        initialRegion={region}
        showsUserLocation={true}
        ref={mapRef}
      >
        <Clusterer
          data={markers} 
          region={region}
          options={DEFAULT_OPTIONS}
          mapDimensions={MAP_DIMENSIONS}
          renderItem={(item) => {
            const [longitude, latitude] = item.geometry.coordinates;

            if (item.properties.cluster_id) {
              // Rendu d’un paquet 
              return (
                <Marker
                  key={`cluster-${item.properties.cluster_id}`}
                  coordinate={{ latitude, longitude }}
                  onPress={() => {
                    mapRef.current?.animateToRegion({
                      latitude,
                      longitude,
                      latitudeDelta: region.latitudeDelta * 0.2,
                      longitudeDelta: region.longitudeDelta * 0.2,
                    }, 500);
                  }}
                >
                  <View
                    style={styles.cluster}
                  >
                    <Text style={styles.clusterText}>
                      {item.properties.point_count}
                    </Text>
                  </View>
                </Marker>
              );
            }

            // Rendu d’un utilisateur
            return (
              <Marker
                key={item.properties.id}
                coordinate={{ latitude, longitude }}
                title={item.properties.userName}
                onPress={() => handleMemberPress(item.properties.id)}
              >
                <Image
                  source={{ uri: item.properties.image }}
                  style={styles.usersMarker}
                />
              </Marker>
            );
          }}
        />

        {!locationGranted && //Si la position de l'utilisateur n'est pas partagé alors on affiche sont marker grace à sa localisation stocker dans la BDD
          <UserMarker/>
        }
      </MapView>
    </View>
  );
};

export default MapsMobileUser;