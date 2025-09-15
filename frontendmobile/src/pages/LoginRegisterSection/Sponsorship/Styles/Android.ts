//🇫🇷 Ce fichier gère le style mobile du composant Sponsorship.js (FrameFigma005)
//🇬🇧 This file manages the mobile style of the Sponsorship.js component (FrameFigma005)
import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'white',
  },

  content: {
    alignItems: 'center',
  },
  
  title: {
    marginTop: height * 0.064,
    fontSize: width * 0.045,
    fontWeight: 'bold',
  },

  buttonContainer: {
    flexDirection: 'row',
    marginTop: height * 0.02,
    padding:20,
    justifyContent:'space-between',
    width: '100%',
    alignItems: 'center',
  },

  containerInput: {
    width: '90%',
    marginTop: height * 0.02,
  },

  headerError: {
    backgroundColor: 'red',
    padding: width * 0.05,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: width * 0.045,
    fontWeight: 'bold',
  },
  footerText: {
    padding: width * 0.025,
    alignItems: 'center',
    fontSize: width * 0.04,
    color: 'grey',
    textAlign: 'center',
  },
});
