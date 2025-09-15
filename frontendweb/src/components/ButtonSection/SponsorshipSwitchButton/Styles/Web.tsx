//🇫🇷 Ce fichier gère le style web du composant EmailScreen.js (FrameFigma004A)
//🇬🇧 This file manages the web style of the EmailScreen.js component (FrameFigma004A)
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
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
});
