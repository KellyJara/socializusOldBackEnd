/* eslint-disable @typescript-eslint/no-deprecated */
//FR Il affiche une carte avec des marqueurs représentant les emplacements des utilisateurs pour le web (FrameFigma023)
//EN designed for web applications. It displays a map with markers representing the locations of users (FrameFigma023)

// Import de React 
import React, { useEffect, useRef, useState } from 'react';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import { Dimensions } from 'react-native';

// Import API
import { GOOGLE_MAPS_API_KEY } from '@env';
import { MarkerClusterer } from "@googlemaps/markerclusterer";
import type { Cluster } from "@googlemaps/markerclusterer";

// Import de Redux
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { userServices } from '../../../../services/user/UserServices';

// Import des types
import {User} from '../../../../redux/Features/Users/userTypes';

declare global {
  interface Window {
    google: {
      maps: {
        Map: (_container: HTMLElement, _opts?: google.maps.MapOptions) => google.maps.Map;
        Marker: (_opts?: google.maps.marker.AdvancedMarkerElement) => google.maps.marker.AdvancedMarkerElement;
        InfoWindow: (_opts?: google.maps.InfoWindowOptions) => google.maps.InfoWindow;
        LatLng: (_lat: number, _lng: number) => google.maps.LatLng;
        MarkerOptions: google.maps.marker.AdvancedMarkerElementOptions;
        MapOptions: google.maps.MapOptions;
        InfoWindowOptions: google.maps.InfoWindowOptions;
      };
    };
    MarkerClusterer: typeof MarkerClusterer;
  }
}

const MapsWebUser = () => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { user, users } = useSelector((state: RootState) => state.user);
  const screenWidth = Dimensions.get('window').width;
  const mapRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const locationType = user?.profile.locationType || 'null';
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const initialPosition = user?.profile.location?.coordinates
    ? { lat: user.profile.location.coordinates[1], lng: user.profile.location.coordinates[0] }
    : { lat: 48.8566, lng: 2.3522 }; // Position par defaut a Paris

  useEffect(() => {
    if (!window.google || !window.google.maps) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places,geometry,marker`;
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
      script.onload = () => setScriptLoaded(true);
    } else {
      setScriptLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (scriptLoaded) {
      initMap();
    }
  }, [scriptLoaded, locationType]);

  const initMap = () => {
     if (!user?._id) {
    console.error('User ID is missing. Cannot update location.');
    return;
  }
    navigator.geolocation.getCurrentPosition(
      async success => {
        const currentPosition = {
          lat: success.coords.latitude,
          lng: success.coords.longitude,
        };
        const position = adjustPosition(currentPosition);
        // mise a jour de la position de l'utilisateur si le partage de sa localisation est autorise
        // si sa position est exact
        if (locationType === 'exact') {
          const updatedLocation: object = {
            location: {
              type: "exact", 
              coordinates: [currentPosition.lng, currentPosition.lat]
            }
          };
          await userServices.updateUser(user?._id, {$set: updatedLocation});
        } else {
          // mise a jour de la position avec un decalage aleatoire si le type de localisation est enregistrer comme approximatif
          const updatedLocation: object = {
            location: {
              type: "approximate", 
              coordinates: [
                currentPosition.lng + (Math.random() - 0.5) * 0.02,
                currentPosition.lat + (Math.random() - 0.5) * 0.02
              ]
            }
          };
          await userServices.updateUser(user?._id, {$set: updatedLocation});
        }
        createMap(position, true);
      },
      _error => {
        console.error('Geolocation failed or permission denied, using initial position.');
        const fallbackPosition = adjustPosition(initialPosition);
        createMap(fallbackPosition, true);
      }
    );
  };

  const adjustPosition = (position: { lat: number; lng: number }) => {
    return {
      lat: parseFloat(position.lat.toString()),
      lng: parseFloat(position.lng.toString()),
    };
  };

  const hashStringToNumber = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const chr = str.charCodeAt(i);
      hash = (hash << 5) - hash + chr;
      hash |= 0;
    }
    return Math.abs(hash);
  };

  // TODO Fonction à modifier pour afficher les utilisateur de façon circulaire
  const createUserIcon = (imageURL: string): string => {
    return imageURL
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

  const handleMemberPress = (userId : string) => {
    navigation.navigate('ProfileScreen', { userId });
  };

  const createMap = (position: { lat: number; lng: number }, showCurrentUser: boolean) => {
    const map = new window.google.maps.Map(mapRef.current as HTMLDivElement, {
      center: position,
      zoom: 14,
      tilt: 60,
    });

    window.google.maps.event.addListener(map, 'zoom_changed', function () {
      if ((map.getZoom() ?? 0) < 14) {
        map.setTilt(0);
      } else {
        map.setTilt(60);
      }
    });

    if (showCurrentUser) {
      const userLocationMarker = new window.google.maps.Marker({
        position,
        map: map,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 7,
          fillColor: '#0000FF',
          fillOpacity: 1,
          strokeWeight: 2,
        },
      });

      new window.google.maps.Circle({
        strokeColor: '#0000FF',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: '#ADD8E6',
        fillOpacity: 0.35,
        map: map,
        center: position,
        radius: 500,
      });

      const overlay = new window.google.maps.OverlayView();
      overlay.onAdd = function () {
        const layer = document.createElement('div');
        layer.style.borderStyle = 'none';
        layer.style.borderWidth = '0px';
        layer.style.position = 'absolute';
        layer.style.whiteSpace = 'nowrap';
        layer.style.fontSize = '14px';
        layer.style.fontWeight = 'bold';
        layer.style.color = 'blue';
        layer.innerText = translations.JsonMapsScreen.JsonYouAreHere;
        const panes = this.getPanes();
        panes?.floatPane.appendChild(layer);

        overlay.draw = function () {
          const projection = this.getProjection();
          const pixel = projection.fromLatLngToDivPixel(userLocationMarker.getPosition() as google.maps.LatLng);
          if (pixel) {
            layer.style.left = pixel.x - layer.offsetWidth / 2 + 'px';
            layer.style.top = pixel.y - layer.offsetHeight - 30 + 'px';
          }
        };
      };
      overlay.setMap(map);
    }

    const markers: google.maps.Marker[] = [];

    users
      .filter(u =>
        u._id !== user?._id // on affiche pas l'utilisateur actuel (il est affiché séparement)
        && !u.blockList?.includes(user?._id) // on affiche pas un utilisateur si l'utilisateur actuel s'est fait bloqué par lui
        && u.profile.location?.coordinates // Si il n'a pas de coordonnée (pour les anciens comptes, les nouveaux on toujours une coordonné lors de la création)
        && (u.profile.locationType === "approximate" || u.profile.locationType === "exact") // comme les coordonnée (approximate par default)
      )
      .forEach((userItem: User) => {
        const [lng, lat] = userItem.profile.location?.coordinates as number[];
          const userPosition = { lat, lng };
          
          // ajuste la position avec un decalage si l'utilisateur n'est pas ami avec l'utilisateur actuel
          if(!user?.social.friends?.includes(userItem._id)){
            const { latOffset, lngOffset } = getOffsetFromId(userItem._id);
            userPosition.lat += latOffset;
            userPosition.lng += lngOffset;
          }
          
          // creation de l'icone
          const marker = new window.google.maps.Marker({
            position: userPosition,
            map: map,

            icon: {
              url: createUserIcon(userItem.profile.mainProfileImageUrl || ""),
              scaledSize: new window.google.maps.Size(40, 40),
              origin: new window.google.maps.Point(0, 0),
              anchor: new window.google.maps.Point(20, 20),
            },
            title: userItem.basicInfo.pseudo,
          });

          marker.addListener("click", () => {
            handleMemberPress(userItem._id)      
          });
          markers.push(marker);
    });

    // un cluster avec le numero d'utilisateurs au centre avec les utilisateurs trop proches les uns des autres
    new MarkerClusterer({
      map,
      markers,
      renderer: {
        render: ({ count, position }: Cluster) => {
          return new google.maps.Marker({
            position,
            icon: {
              url: `data:image/svg+xml;base64,${btoa(`
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="20" fill="rgba(0,122,255,0.6)" />
                  <text x="20" y="22" font-size="14" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">
                    ${count}
                  </text>
                </svg>
              `)}`,
              scaledSize: new google.maps.Size(40, 40),
            },
            label: {
              text: count.toString(),
              color: "white",
              fontSize: "12px",
            },
          });
        },
      },
    });
  };

  return <div ref={mapRef} style={{ height: screenWidth > 768 ? '400px' : '800px', width: '100%' }} />;
};

export default MapsWebUser;