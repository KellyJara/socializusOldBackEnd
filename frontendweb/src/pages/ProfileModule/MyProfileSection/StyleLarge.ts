import {StyleSheet} from 'react-native';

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
    zIndex: 9,
  },

  container: {
    backgroundColor: 'white',
    flexDirection: 'column',
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  contentContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  rightContainer: {
    width: '55%', // ou flex: 1
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: 10,
  },

  leftContainer: {
    width: '45%', // ou flex: 1
    flexDirection: 'column',
    paddingRight: 10,
  },
  leftContainerDescription: {
    flex: 1,
    flexDirection: 'column',
    paddingRight: 10,
  },
  rightContainerDescription: {
    flex: 1,
    flexDirection: 'column',
    paddingLeft: 10,
    paddingTop: 70,
  },
  contentContainerDescription: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
  },
});
