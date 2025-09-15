//🇫🇷 Ce fichier gère le style web du composant ExistingUserPasswordScreen.js (FrameFigma006a)
//🇬🇧 This file manages the web style of the ExistingUserPasswordScreen.js component (FrameFigma006a)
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
  password: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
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
  condition: {
    marginVertical: '5%',
    width: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 1,
  },
  forgotPassword: {
    marginTop: '10%',
    marginHorizontal: '5%',
    width: '80%',
  },
  forgotTxt: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  btnForgotContainer: {
    margin: 10,
    borderWidth: 1,
    padding: 10,
    borderRadius: 15,
  },
  btnForgot: {
    alignContent: 'center',
    justifyContent: 'center',
  },
  btnTextForgot: {
    color: '#59C09B',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginVertical: '10%',
    justifyContent: 'space-between',
    width: '100%',
    paddingLeft: 25,
    paddingRight: 25,
    alignItems: 'center',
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
