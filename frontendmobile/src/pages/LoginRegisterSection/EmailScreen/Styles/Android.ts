//🇫🇷 Ce fichier gère le style mobile du composant EmailScreen.js (FrameFigma004A)
//🇬🇧 This file manages the mobile style of the EmailScreen.js component (FrameFigma004A)
import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },

  description: {
    padding:5,
    fontSize: 16,
    marginTop:'5%',
    fontStyle:'italic',
  },
  subtitle: {
    fontSize: width * 0.045,
    fontWeight: 'bold',
    marginTop: height * 0.02,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  email: {
    marginTop:'2%',
    width: '80%',
  },

  sponsorship: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: width * 0.0625,
    width: '100%',
  },

  buttonSponsorshipAccount: {
    borderWidth: 1,
    padding: width * 0.025,
    borderTopLeftRadius: width * 0.0375,
    borderBottomLeftRadius: width * 0.0375,
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textButtonSponsorshipAccount: {
    fontSize:width* 0.035,
    fontWeight: 'bold',
  },
  buttonNoSponsorshipAccount: {
    borderWidth: 1,
    padding: width * 0.025,
    borderTopRightRadius: width * 0.0375,
    borderBottomRightRadius: width * 0.0375,
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop:'5%',
  },
  terms: {
    fontSize: width * 0.03,
    textAlign: 'center',
  },
  forgotPassword: {
    marginTop: '2%',
    fontSize: width * 0.035,
    textAlign: 'center',
    marginHorizontal: width * 0.075,
  },
  underline: {
    fontSize: width * 0.035,
    textDecorationLine: 'underline',
    marginLeft: 4,
  },
  condition: {
    width: '65%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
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
});