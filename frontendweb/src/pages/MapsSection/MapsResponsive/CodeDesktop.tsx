// FR creer un tableau de navigation
// EN create a tab  navigation

import React from 'react';
import { Text, TouchableOpacity, View, Dimensions, ScrollView/*, useWindowDimensions*/  } from 'react-native';
//import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ActivitiesScreen from '../ActivitiesMapScreen/Code';
import UsersScreen from '../UsersMapsScreen/Code';
//import DrawerWeb from '../../../../src/components/DrawerNavigator/DrawerWeb/Code';
//import BottomGreenNavigator from '../../../../src/navigation/BottomNavigator/BottomGreenNavigator/Code';
//import { MaterialTopTabBarProps as CustomTabBarProps } from "@react-navigation/material-top-tabs";
import { /*useDispatch,*/ useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import desktopStyles from './Styles/StyleDesktop';

const MapsResponsive= () => {
  const { translations } = useSelector((state: RootState) => state.language);
  const screenWidth = Dimensions.get('window').width;
  //const { width } = useWindowDimensions();
  //const isMobile = width <= 768;
  //const dispatch = useDispatch();


  const labels = {
    users: translations?.JsonTopNav?.JsonMapsSecondLineUsers || 'Users',
    activities: translations?.JsonTopNav?.JsonMapsSecondLineActivities || 'Activities'
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      {/* Barre personnalisée simulant les tabs */}
      <View style={{ flexDirection: 'row', backgroundColor: '#000' }}>
        {[labels.users, labels.activities].map((label, index) => (
          <TouchableOpacity
            key={index}
            style={desktopStyles.touchable}
            disabled={true} // Désactivé, car ce ne sont plus des tabs interactifs
          >
            <Text style={desktopStyles.label}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Contenu : les deux cartes */}
      <View style={{ flex: 1, flexDirection: screenWidth > 768 ? 'row' : 'column'}}>
        <View style={{ flex: 1, height: screenWidth > 768 ? '100%' : 400, paddingHorizontal: 10, paddingTop: 10, paddingBottom: '10%'   }}>
          <UsersScreen />
        </View>
        <View style={{ flex: 1, height: screenWidth > 768 ? '100%' : 400, padding: 10  }}>
          <ActivitiesScreen />
        </View>
      </View>
    </ScrollView>
  );
};

export default MapsResponsive;