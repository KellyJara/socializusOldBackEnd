//🇫🇷 Ce fichier gère le style web du composant EmailScreen.js (FrameFigma004A)
//🇬🇧 This file manages the web style of the EmailScreen.js component (FrameFigma004A)
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },

  description: {
    marginTop: '5%',
    fontSize: 14,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: '5%',
  },

  content: {
    maxWidth: 425,
    width: '100%',
    alignItems: 'center',
    height: '100%',
    marginHorizontal: 'auto',
  },

  email: {
    marginTop: '3%',
        width: '80%'

  },
  passwordContent: {
    marginHorizontal: '5%',
    width: '80%',
  },
  password: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },

  sponsorship: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    width: '100%',
  },
  buttonSponsorshipAccount: {
    borderWidth: 1,
    padding: 10,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    width: '45%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textButtonSponsorshipAccount: {
    fontWeight: 'bold',
  },
  buttonNoSponsorshipAccount: {
    borderWidth: 1,
    padding: 10,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    width: '45%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnContainer: {
    width: '100%',
    alignItems: 'center',
    marginVertical: '5%',
  },
  terms: {
    fontSize: 12,
    textAlign: 'center',
  },
  forgotPassword: {
    marginTop: '5%',
    fontSize: 14,
    textAlign: 'center',
  },
  underline: {
    fontSize: 14,
    textDecorationLine: 'underline',
    marginLeft: 4,
  },
  condition: {
    width: '65%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '8%',
  },
  headerError: {
    backgroundColor: 'red',
    padding:20,
    alignItems: 'center',
    width: '150%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
