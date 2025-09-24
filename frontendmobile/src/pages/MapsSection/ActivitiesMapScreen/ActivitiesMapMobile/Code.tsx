// FR affiche une carte Google Maps dans le web et y place des marqueurs correspondant à des activités récupérées depuis une API (FrameFigma023D)
// EN Display a Google Maps on the web and place markers corresponding to activities retrieved from an API. (FrameFigma023D)
import React, { useState, useEffect, useRef } from 'react';
import { View, Dimensions, Platform, PermissionsAndroid, Image, ImageSourcePropType, Text } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import MapView, { Marker, Region } from 'react-native-maps';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Clusterer } from 'react-native-clusterer';
import { useDispatch, useSelector } from 'react-redux';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice';
import { RootState } from '../../../../redux/Store';
import { InterestedServices } from '../../../../services/activities/InterestedServices';
import { authorServices } from '../../../../services/activities/auhorServices';
import { ActivityServices } from '../../../../services/activities/ActivityServices';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import {User} from '../../../../redux/Features/Users/userTypes';
import { MapsComponentProps } from '../../../../types/Activity/MapsProps';
import { hostname } from '../../../../../hostName/hostName';
import { activitiesIcon } from '../../../../constants/VectorsOnOff/ActivityListIcon';

// Import Styles (Android & Ios)
import StylesAndroid from "./../Styles/Android";
import StylesIos from "./../Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios")
     return StylesIos;
  return StylesAndroid;
};
const styles = getStyles();

// FR Import des Icons / EN Import icons
import BusinessIcon from '../../../../assets/Images/Activity/Business.png';
import AfterworkIcon from '../../../../assets/Images/Activity/Afterwork.png';
import AperoIcon from '../../../../assets/Images/Activity/Apero.png';
import TravelIcon from '../../../../assets/Images/Activity/Travel.png';
import DancingIcon from '../../../../assets/Images/Activity/Dancing.png';
import SportsIcon from '../../../../assets/Images/Activity/Sports.png';
import MusicIcon from '../../../../assets/Images/Activity/Music.png';
import PrivateIcon from '../../../../assets/Images/Activity/Private.png';
import MutualHelpIcon from '../../../../assets/Images/Activity/MutualHelp.png';
import LinguisticIcon from '../../../../assets/Images/Activity/Linguistic.png';
import MovieIcon from '../../../../assets/Images/Activity/Movie.png';
import GamesIcon from '../../../../assets/Images/Activity/Games.png';
import CultureIcon from '../../../../assets/Images/Activity/Culture.png';
import MealIcon from '../../../../assets/Images/Activity/Meal.png';
import PartyIcon from '../../../../assets/Images/Activity/Party.png';
import PicnicIcon from '../../../../assets/Images/Activity/Picnic.png';

// Mappage des icônes pour chaque type d'activité rn utilisant des images importées au lieu de require 
const activitiesIconMapping: { [key: number]: ImageSourcePropType } = {
  0: AfterworkIcon,
  1: AperoIcon,
  2: BusinessIcon,
  3: CultureIcon,
  4: DancingIcon,
  5: GamesIcon,
  6: LinguisticIcon,
  7: MealIcon,
  8: MovieIcon,
  9: MusicIcon,
  10: MutualHelpIcon,
  11: PartyIcon,
  12: PicnicIcon,
  13: PrivateIcon,
  14: SportsIcon,
  15: TravelIcon
};

const MAP_DIMENSIONS = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
};

const DEFAULT_OPTIONS = {
  radius: 10,
  minPoints: 2,
};

interface IActivityMarker {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
  properties: {
    id: string;
    topic: number;
    title: string;
    cluster: boolean;
    cluster_id?: number;
    point_count?: number;
  };
}

const MapsMobileActivities = ({ users: _users }: MapsComponentProps) => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const mapRef = useRef<MapView>(null);
  const { translations } = useSelector((state: RootState) => state.language);
  const [activityMarkers, setActivityMarkers] = useState<IActivityMarker[]>([]);

  const dispatch = useDispatch();

  const [region, setRegion] = useState<Region>({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const setActivityTopicTitle = (data: string) => {
    dispatch(ActivitiesSlice.actions.setActivityTopicTitle(data));
  };

  const setActivityView = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setActivityView(data));
  };

  const setAuthor = (data: User) => {
    dispatch(ActivitiesSlice.actions.setAuthor(data));
  };

  const requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      Geolocation.requestAuthorization();
      return true;
    }
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return false;
  };

  const getCurrentPosition = () => {
    Geolocation.getCurrentPosition(
      position => {
        setRegion({
          ...region,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => console.warn(error),
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 },
    );
  };

  const fetchActivities = async () => {
    try {
      const userToken = await AsyncStorage.getItem('userToken');
      const response = await fetch(`${hostname}/activities`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      if (!response.ok) throw new Error('Failed to fetch activities');
      const data: Activity[] = await response.json();

      const markers: IActivityMarker[] = data
        .filter((act: Activity) => {
          const { date, location } = act;

          // Ignorer les activités passées
          if (new Date(date) < new Date()) return;

          // Vérifie que la localisation est définie correctement
          const hasValidLocation = location?.latitude && location?.longitude;
          return hasValidLocation;
        })
        .map(act => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [act.location.longitude, act.location.latitude],
          },
          properties: {
            id: act._id,
            topic: act.topic,
            title: `${act.title} - ${act.attendees?.length} ${translations.JsonActivityPages.JsonActivityScreen.JsonParticipants}`,
            cluster: false,
          },
        }));
      setActivityMarkers(markers);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    requestLocationPermission().then(granted => {
      if (granted) {
        getCurrentPosition();
        
      }
    });
    fetchActivities();
  }, []);

  const getActAuthor = async (authorID: string) => {
    try {
      const author = await authorServices.getAuthor(authorID);
      setAuthor(author);
    } catch (error) {
      console.log("Error from getActAuthor", error);
    }
  };

  const handleActivityPress = async (activityId: string) => {
    const response = await ActivityServices.getActivity(activityId);
    const activity = response.data;
    await InterestedServices.addUserIdToInterestedArray(activity);;
    setActivityView({ ...activity });
    await getActAuthor(activity.author)
    setActivityTopicTitle(activitiesIcon[activity.topic]?.activityTitle);
    navigation.navigate('Activity', { activityId: activity._id });
  };

  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={MAP_DIMENSIONS}
        region={region}
        showsUserLocation={true}
        onRegionChangeComplete={setRegion}
        mapType='satellite'>
        <Clusterer
          data={activityMarkers}
          region={region}
          options={DEFAULT_OPTIONS}
          mapDimensions={MAP_DIMENSIONS}
          renderItem={(item) => {
            const [longitude, latitude] = item.geometry.coordinates;

            if (item.properties.cluster_id) {
              return (
                <Marker
                  key={`cluster-${item.properties.cluster_id}`}
                  coordinate={{ latitude, longitude }}
                  onPress={() => {
                    mapRef.current?.animateToRegion({
                      latitude,
                      longitude,
                      latitudeDelta: region.latitudeDelta * 0.5,
                      longitudeDelta: region.longitudeDelta * 0.5,
                    }, 500);
                  }}>
                  <View
                    style={{
                      backgroundColor: 'rgba(0,122,255,0.6)',
                      borderRadius: 30,
                      width: 40,
                      height: 40,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>
                      {item.properties.point_count}
                    </Text>
                  </View>
                </Marker>
              );
            }

            // Marker individuel (activité)
            return (
              <Marker
                key={item.properties.id}
                coordinate={{ latitude, longitude }}
                title={item.properties.title}
                onPress={() => handleActivityPress(item.properties.id)}
              >
                <View style={[styles.imageContainer, {
                  width: Dimensions.get('window').width * 0.15,
                  height: Dimensions.get('window').width * 0.15,
                }]}>
                  <Image
                    source={activitiesIconMapping[item.properties.topic]}
                    style={styles.imageItem}
                  />
                </View>
              </Marker>
            );
          }}/>
      </MapView>
    </View>
  );
};

export default MapsMobileActivities;
