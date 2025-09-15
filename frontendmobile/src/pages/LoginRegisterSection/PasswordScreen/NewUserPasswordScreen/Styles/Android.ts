//🇫🇷 Ce fichier gère le style mobile du composant NewUserPasswordScreen.js (FrameFigma006b)
//🇬🇧 This file manages the mobile style of the NewUserPasswordScreen.js component (FrameFigma006b)
import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },

  content: {
    padding: 20,
    width:450,
  },
  passwordContent: {
    width: '100%',
    padding: 20,
  },

  terms: {
    fontSize: width * 0.04, // Adjusted to 3% of screen width
    textAlign: 'center',
  },

  condition: {
    marginTop: height * 0.02, // Adjusted to 5% of screen height
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: {
    fontSize: width * 0.03, // Adjusted to 3% of screen width
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: height * 0.01,
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    padding:20,
  },
  headerError: {
    backgroundColor: 'red',
    padding: 10, // Adjusted to 5% of screen width
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: 5, // Adjusted to 4.5% of screen width
    fontWeight: 'bold',
  },
});
