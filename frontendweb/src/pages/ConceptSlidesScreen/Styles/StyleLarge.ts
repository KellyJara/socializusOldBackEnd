import { StyleSheet } from 'react-native';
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
   threeSlidesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    flexWrap: 'nowrap',
    // overflow: 'scroll',
    flex: 1,
  },
  slideContainer: {
    width: '28%',
    alignItems: 'center',
    marginVertical: 20,
    elevation: 2,
    maxWidth: 500,
    flexWrap: 'wrap',
    overflow: 'hidden',
    justifyContent: 'space-between',
    padding: 10,
  },
  slideImage: {
    width: '100%',
    height: '50%',
    resizeMode: 'contain',
    marginBottom: 15,
  },
  slideImageBottom: {
      width: '100%',
      height: '50%',
      resizeMode: 'contain',

    },
  slideTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'Poppins-Bold',
  },
  slideDescription: {
    fontSize: 20,
    textAlign: 'center',
    color: '#555',
  },
  navButton: {
    padding: 20,
    zIndex: 1,
    justifyContent: 'center',
  },
  drawerContainer: {
    width: 300,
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
    width: '84%', // ou flex: 1
    flexDirection: 'column',
    padding: 5,
    backgroundColor: '#fff',
  },
  slideContent: {
  marginTop: 15,
  width: '100%',
  alignItems: 'center',
  minWidth: 300,
  },
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  subTitle: {
    fontSize: 24,
    color: 'green',
    textAlign: 'center',
    },
  rowContainer: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
  },
  columnContainer: {
    flexDirection: 'column',
    width: '100%',
    height: '100%',
  },
});
