import { StyleSheet } from 'react-native';

const drawerWidth = 300;
const scrrensRightWidth = 450;

export const desktopStyles = StyleSheet.create({
  containerDesktop: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f5f7fa',
  },

  drawerContainer: {
    width: drawerWidth,
    backgroundColor: '#f0f0f0',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },

  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },

  rightContentContainer: {
    width: scrrensRightWidth,
    flexDirection: 'column',
    backgroundColor: '#fafafa',
  },
});
