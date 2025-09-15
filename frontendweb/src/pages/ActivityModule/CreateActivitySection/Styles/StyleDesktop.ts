import {StyleSheet} from 'react-native';
//import { green } from 'react-native-reanimated/lib/typescript/Colors';

/*const drawerWidth = 300;
const scrrensRightWidth = 450;*/

export const desktopStyles = StyleSheet.create({
  desktopContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    flexWrap: 'nowrap',
    flex: 1,
  },
  drawerContainer: {
    flexGrow: 1,
    backgroundColor: '#f0f0f0',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  rightContentContainer: {
    flexGrow: 1,
    flexDirection: 'column',
    padding: 5,
    backgroundColor: '#fff',
  },
  rowContainer: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
  },
});