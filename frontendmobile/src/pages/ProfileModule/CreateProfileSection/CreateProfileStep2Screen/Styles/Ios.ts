import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    flexDirection: 'column',
    width: '100%',
    justifyContent: 'space-between', // 🔥 Ajout pour placer les éléments en haut et en bas
  },

  nameContent: {
    width: '80%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    marginTop: height * 0.05,
  },
  lastName: {
    marginTop: height * 0.02,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  firstName: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  btnContainer: {
    width: '95%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: height * 0.06, // 🔥 Pour bien coller les boutons au bas de l'écran
    alignSelf: 'center',
  },
  comment: {
    marginTop: height * 0.015,
    fontSize: width * 0.032,
    width: '100%',
    textAlign: 'center',
  },
  
  errorText: {
    color: 'red',
    fontSize: width * 0.03,
  },
  headerError: {
    backgroundColor: 'red',
    padding: height * 0.025,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: width * 0.045,
    fontWeight: 'bold',
  },
});
