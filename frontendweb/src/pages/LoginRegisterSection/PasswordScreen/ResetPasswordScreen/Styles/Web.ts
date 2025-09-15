//🇫🇷 Ce fichier gère le style web du composant ResetPasswordScreen.js (FrameFigma006c)
//🇬🇧 This file manages the web style of the ResetPasswordScreen.js component (FrameFigma006c)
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
    marginTop: '20%',
    marginHorizontal: '5%',
    width: '80%',
  },
  buttonContainer: {
    //alignItems: 'flex-start',
    flexDirection: 'row',
    marginVertical: '10%',
    justifyContent: 'space-between',
    width: '100%',
    paddingLeft: 25,
    paddingRight: 25,
    alignItems: 'center',
  },
  condition: {
    marginTop: '10%',
    width: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 1,
  },
  terms: {
    fontSize: 12,
    textAlign: 'center',
  },
  underline: {
    fontSize: 12,
    textDecorationLine: 'underline',
    textAlign: 'center',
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
