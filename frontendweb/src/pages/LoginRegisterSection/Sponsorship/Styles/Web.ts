//🇫🇷 Ce fichier gère le style web du composant Sponsorship.js (FrameFigma005)
//🇬🇧 This file manages the web style of the Sponsorship.js component (FrameFigma005)
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'white',
  },

  content: {
    maxWidth: 425,
    width: '100%',
    alignItems: 'center',
  },

  title: {
    marginTop: '10%',
    fontSize: 20,
    fontWeight: 'bold',
  },

  buttonContainer: {
    flexDirection: 'row',
    marginTop: '18%',
    width: '100%',
    justifyContent: 'space-between',
  },

  containerInput: {
    marginTop: '10%',
    width: '80%',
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
  footerText: {
    width: '100%',
    marginTop: '10%',
    alignItems: 'center',
    fontSize: 14,
    color: 'grey',
    textAlign: 'center',
  },
});
