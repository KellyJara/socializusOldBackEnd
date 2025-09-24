// FR affiche une carte Google Maps dans le web et y place des marqueurs correspondant à des activités récupérées depuis une API (FrameFigma023D)
// EN Display a Google Maps on the web and place markers corresponding to activities retrieved from an API. (FrameFigma023D)

// Import React 
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions } from 'react-native';
// Import API
import { GOOGLE_MAPS_API_KEY } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import type { Cluster } from "@googlemaps/markerclusterer";
import { MarkerClusterer } from "@googlemaps/markerclusterer";

// Import redux et services
import ActivitiesSlice from '../../../../redux/Features/Users/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { authorServices } from '../../../../services/activities/auhorServices';

// Import types
import {CoordsType} from "../../../../types/Activity/LocationsTypes";
import {Activity} from "../../../../redux/Features/Activity/activityTypes";
import {MapsComponentProps} from "../../../../types/Activity/MapsProps";
import {User} from '../../../../redux/Features/Users/userTypes';

// Import Hostname
import { hostname } from '../../../../../hostName/hostName';

// Import Icon
import { activitiesIcon } from '../../../../constants/VectorsOnOff/ActivityListIcon';

const topicTitle: { [key: number]: string } = {
  0: 'Afterwork',
  1: 'Apero',
  2: 'Business',
  3: 'Culture',
  4: 'Dancing',
  5: 'Games',
  6: 'Linguistic',
  7: 'Meal',
  8: 'Movie',
  9: 'Music',
  10: 'MutualHelp',
  11: 'Party',
  12: 'Picnic',
  13: 'Private',
  14: 'Sports',
  15: 'Travel',
};

const MapsWebActivities = ({ users: _users }: MapsComponentProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const screenWidth = Dimensions.get('window').width;
  
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [activities, setActivities] = useState([]);
  const parisCoordinates = { lat: 48.8566, lng: 2.3522 };

  const mapRef = useRef(null);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const dispatch = useDispatch();
    
  const setActivityTopicTitle = (data: string) => {
    dispatch(ActivitiesSlice.actions.setActivityTopicTitle(data));
  };

  const setActivityView = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setActivityView({
      ...data,
    }))
  };

  const setAuthor = (data: User) => {
    dispatch(ActivitiesSlice.actions.setAuthor({
      ...data,
      _id: data._id
    }))
  };
  
  const fetchActivities = async () => {
    try {
      const userToken = await AsyncStorage.getItem('userToken');
      const response = await fetch(`${hostname}/activities`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      setActivities(data);
    } catch (error) {
      console.error('Error fetching activities:', error);
    }
  };

  // Charger le script de l'API Google Maps et récupérer les activitées
  useEffect(() => {
    if (!window.google || !window.google.maps) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places,geometry`;
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
      script.onload = () => setScriptLoaded(true);
    } else {
      setScriptLoaded(true); // Le script est déjà chargé
    }

    fetchActivities();
  }, []);

  // Initialisation de la carte une fois le script chargé
  useEffect(() => {
    if (scriptLoaded) {
      initMap();
    }
  }, [scriptLoaded, activities]);

  const initMap = () => {
    navigator.geolocation.getCurrentPosition(
      position => {
        const userPosition = { lat: position.coords.latitude, lng: position.coords.longitude };
        initializeMap(userPosition, true);
      },
      () => {
        // Utilisation de Paris comme emplacement par défaut si la géolocalisation échoue
        initializeMap(parisCoordinates, false);
      },
    );
  };

  const getActAuthor = async (authorID: string) => {
    try {
      const author = await authorServices.getAuthor(authorID);
      setAuthor(author)
    } catch (error) {
      console.log("Error from getActAuthor", error);
    }
  }

  const handleActivityPress = async (activity : Activity) => { // Redirige vers la page de l'acitivité en paramètres
    setActivityView({ ...activity});
    await getActAuthor(activity.basicInfo.author)
    setActivityTopicTitle(activitiesIcon[activity.topic]?.activityTitle);
    navigation.navigate('Activity', { activityId: activity._id });  
  };

  const initializeMap = (center: CoordsType, showCurrentUser: boolean) => {
    if (!mapRef.current) {
      console.error('mapRef is not assigned to a DOM element');
      return;
    }
    const map = new window.google.maps.Map(mapRef.current, {
      center,
      zoom: 15, // Définit un niveau de zoom initial élevé pour tester l'inclinaison
      mapTypeId: window.google.maps.MapTypeId.ROADMAP, // Utilisation de l'ID de type de carte SATELLITE pour mieux visualiser l'inclinaison
      tilt: 60, // Incline la vue de la carte de 45 degrés, si disponible
    });
    window.google.maps.event.addListener(map, 'zoom_changed', function () {
      if ((map.getZoom() ?? 0) < 15) {
        map.setTilt(0); // Désactive l'inclinaison si le niveau de zoom est inférieur à 18
      } else {
        map.setTilt(60); // Active l'inclinaison à 45 degrés si le niveau de zoom est de 18 ou plus
      }
    });
    if (showCurrentUser) {
      // Création du marqueur sans label pour l'emplacement de l'utilisateur
      new window.google.maps.Marker({
        position: center,
        map: map,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 6,
          fillColor: '#0000FF',
          fillOpacity: 1,
          strokeWeight: 2,
        },
      });

      new window.google.maps.Circle({ // Affichage d'un cercle autour de l'utilisateur actuel
        strokeColor: '#0000FF',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: '#ADD8E6',
        fillOpacity: 0.35,
        map: map,
        center,
        radius: 500,
      });

      // Création d'un overlay pour "You are Here"
      const overlay = new window.google.maps.OverlayView();
      overlay.onAdd = function () {
        const layer = document.createElement('div');
        layer.style.border = 'none';
        layer.style.borderWidth = '0px';
        layer.style.position = 'absolute';
        layer.style.color = 'black';
        layer.style.fontWeight = 'bold';
        layer.style.fontSize = '14px';
        layer.innerHTML = 'You are Here';

        // Ajoute le div personnalisé au floatPane de la carte (utilisé pour positionner les éléments en dessus de la carte)
        const panes = this.getPanes();
        panes?.floatPane.appendChild(layer);

        overlay.draw = function () {
          const projection = this.getProjection();
          // Convertit les coordonnées LatLng en pixel sur la carte
          const pixel = projection.fromLatLngToDivPixel(center);

          // Positionne le div en fonction des pixels, avec un décalage pour être en haut à droite du marqueur
          if (pixel){
            layer.style.left = pixel.x + 10 + 'px';
            layer.style.top = pixel.y - 20 + 'px';  
          }
        };
      };

      // Fixe la carte à l'overlay et l'affiche
      overlay.setMap(map);


    }

    const markers: google.maps.Marker[] = []; // Tableau de markers contenant les activitées

    // On ajoute les activitées dans le marker
    activities.forEach((activity: Activity) => {
      const { schedule: {date}, location } = activity;

      if (new Date(date) < new Date()) return; // si l'activité est passé

      const hasValidLocation = location?.latitude && location?.longitude;
      if (hasValidLocation) { // On affiche l'activité que si elle est localisé
        const position = { lat: location.latitude, lng: location.longitude };
        const topic : string = topicTitle[activity.topic]
        const iconUrl : string = 'https://socializus.com/images/ColorsTopicActivity/'+ topic + '.svg';
        const marker = new window.google.maps.Marker({
          position,
          map,
          icon: {
            url: iconUrl.toString(),
            scaledSize: new window.google.maps.Size(50, 50),
          },
          title: `${activity.basicInfo.title} - ${activity.social.attendees?.length} ${translations.JsonActivityPages.JsonActivityScreen.JsonParticipants}`,
        });

        // Ajout d'un événement au click qui permet de rediriger l'utilisateur vers l'activité
        marker.addListener("click", () => {
          handleActivityPress(activity)      
        });

        // On l'ajoute dans le tableau
        markers.push(marker);
      }
    });

    // affichage des clusters (paquet)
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

export default MapsWebActivities;