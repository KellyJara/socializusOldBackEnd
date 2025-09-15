//🇫🇷 Ce fichier gère le style web du composant NewUserPasswordScreen.js (FrameFigma006b)
//🇬🇧 This file manages the web style of the NewUserPasswordScreen.js component (FrameFigma006b)
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },

  content: {
    maxWidth: 425,
    width: '100%',
    alignItems: 'center',
  },

  passwordContent: {
    marginTop: '5%',
  },

  terms: {
    fontSize: 12,
    textAlign: 'center',
  },

  condition: {
    marginTop: '15%',
    alignItems: 'center',
    gap: 1,
  },

  underline: {
    fontSize: 12,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },

  buttonContainer: {
    flexDirection: 'row',
    marginTop: '20%',
    justifyContent: 'space-between',
    width: '100%',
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
