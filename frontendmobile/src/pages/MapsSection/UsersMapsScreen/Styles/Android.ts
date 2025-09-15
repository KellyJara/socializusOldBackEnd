import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container : {
    flex: 1 
  },
  userMarker: {
    width: 13,
    height: 13,
    borderRadius: 10,
    backgroundColor: '#4285f4' ,
    borderWidth: 1,
    borderColor: 'white',
  },
  usersMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'white',
  },
  cluster : {
    backgroundColor: 'rgba(0,122,255,0.6)',
    borderRadius: 30,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clusterText : {
    color: 'white',
    fontWeight: 'bold'
  }
});

export default styles