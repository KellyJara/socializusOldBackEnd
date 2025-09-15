//🇫🇷 Ce fichier gère le style mobile du composant NewUserPasswordScreen.js (FrameFigma006b)
//🇬🇧 This file manages the mobile style of the NewUserPasswordScreen.js component (FrameFigma006b)
import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    padding:'10%'
  },

  content: {
    width:450,
    alignItems: 'center',
  },
  
  passwordContent: {
    marginTop: height * 0.20, // Adjusted to 20% of screen height
    marginHorizontal: width * 0.05, // Adjusted to 5% of screen width
    width: '80%',
  },
  terms: {
    fontSize: width * 0.03, // Adjusted to 3% of screen width
    textAlign: 'center',
  },
  condition: {
    marginVertical: height * 0.05, // Adjusted to 5% of screen height
    width: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 1,
  },
  underline: {
    fontSize: width * 0.03, // Adjusted to 3% of screen width
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  buttonContainer: {
      flexDirection: 'row',
      marginTop: height * 0.0625,
      justifyContent: 'space-around',
      width: '80%',
      alignItems: 'center',
    },
  headerError: {
    backgroundColor: 'red',
    padding: width * 0.05, // Adjusted to 5% of screen width
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: width * 0.045, // Adjusted to 4.5% of screen width
    fontWeight: 'bold',
  },
});
