import {StyleSheet, Dimensions, ViewStyle, TextStyle, ImageStyle} from 'react-native';

const {width, height} = Dimensions.get('window');
const _isMobile = width < 768;
// Define styles that can be handled by StyleSheet.create
const baseStyles = StyleSheet.create({
  tabBarStyle: {
    height: 70,
    width: '100%',
  } as ViewStyle,
  tabBarItemStyle: {
    flexDirection: 'column', // Ensures Vectors and texts are one above the other.
  } as ViewStyle,
  tabBarIconStyle: {
    height: 30, // Fixed height for all Vectors.
  } as ImageStyle,
  tabBarLabelStyle: {
    fontSize: 16,
    marginLeft: 0,
    marginBottom: 3,
  } as TextStyle,

  tabBarIconContainer: {
    position: 'relative',
  } as ViewStyle,

  floatingMessageNotification: {
    top: -7,
    width: 20,
    height: 20,
    right: -7,
    borderRadius: 150,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
  } as ViewStyle,

  floatingMessageNotificationText: {
    color: 'white',
  } as TextStyle,

  halfHeightContainer: {
    height: height,
    width: '100%',
  } as ViewStyle,

  TopTabBarStyle: {
    backgroundColor: 'white',
    width: '100%',
    height: 50,
  } as ViewStyle,

  TopTabBarItemStyle: {
    width: 200,
    height: '100%',
    padding: 0,
    margin: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  } as ViewStyle,
});

// Define custom styles object with additional properties
const customStyles = {
  tabBarOptions: {
    activeTintColor: 'blue',
    inactiveTintColor: 'gray',
  },
  screenOptionsStyles: {
    tabBarStyle: baseStyles.tabBarStyle,
    tabBarItemStyle: baseStyles.tabBarItemStyle,
    tabBarActiveTintColor: 'white', // Text color for the active tab.
    tabBarInactiveTintColor: 'white', // Text color for the inactive tabs.
    tabBarActiveBackgroundColor: '#F48225',
    tabBarInactiveBackgroundColor: '#59C09B',
  },

  TopBarStyles: {
    halfHeightContainer: baseStyles.halfHeightContainer,
    TopTabBarItemStyle: baseStyles.TopTabBarItemStyle,
    TopTabBarStyle: baseStyles.TopTabBarStyle,
  },

  tabScreenOptions: {
    tabBarIconStyle: baseStyles.tabBarIconStyle,
    tabBarLabelStyle: baseStyles.tabBarLabelStyle,
  },

  tabBarIconContainer: baseStyles.tabBarIconContainer,
  floatingMessageNotification: baseStyles.floatingMessageNotification,
  floatingMessageNotificationText: baseStyles.floatingMessageNotificationText,

  // ✅ Exposé ici pour usage dans d'autres fichiers
};

export default customStyles;
