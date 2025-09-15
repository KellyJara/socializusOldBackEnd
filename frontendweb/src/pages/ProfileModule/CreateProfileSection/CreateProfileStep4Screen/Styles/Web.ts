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
  ProfilView:{
    marginTop:'5%',
    width: 120,
    height: 120, 
    position: 'relative',
    alignItems:'center',
  },
  picture: {
    width: '100%',
    height:'100%',
    borderRadius: 60,
    overflow: 'hidden', 
  },
  camera: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },

  image: {
    width: 120,
    height: 120,
  },
  btnContainer: {
    width: '40%',
    alignItems: 'center',
    marginTop: '5%',
  },
  headerError: {
    backgroundColor: 'red',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
      color: 'white',
      fontSize: 18,
      fontWeight: 'bold',
  },
});
