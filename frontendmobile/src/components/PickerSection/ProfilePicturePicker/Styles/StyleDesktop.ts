import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  profile: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'white',
  },
  mainView: {
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'white',
  },
  ProfilView: {
    marginTop: '5%',
    width: 260,
    height: 260,
    position: 'relative',
    alignItems: 'center',
  },
  picture: {
    width: '100%',
    height: '100%',
    borderRadius: 180,
    overflow: 'hidden',
  },
  camera: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  image: {
    width: 260,
    height: 260,
  },
});
