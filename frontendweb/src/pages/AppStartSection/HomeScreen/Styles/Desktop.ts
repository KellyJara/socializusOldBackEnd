// frontendweb/src/pages/AppStartSection/HomeScreen/Styles/Desktop.ts
// 🇫🇷 Ce fichier gère le style desktop du composant HomeScreen/Code.tsx (FrameFigma001)
// 🇬🇧 This file manages the desktop style of the HomeScreen/Code.tsx component (FrameFigma001)

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  backgroundMosaic: {
    flex: 1,
    width: '100%',
  },
  mosaicLine: {
    flexDirection: 'row',
  },
  imageCover: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  logo: {
    position: 'absolute',
    top: '30%',
    left: '50%',
    transform: [{ translateX: '-50%' }, { translateY: '-50%' }],
    width: 360,
    height: 270,
  },
  content: {
    position: 'absolute',
    top: '65%',
    left: '50%',
    transform: [{ translateX: '-50%' }, { translateY: '-50%' }],
    flex: 1,
    alignItems: 'center',
    padding: 25,
    width: '100%',
  },
  btnContainer: {
    marginTop: '10%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: 250,
    height: 90,
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#38A858',
  },
  btnStart: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  condition: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  terms: {
    fontSize: 14,
    color: 'white',
    marginLeft: 4,
  },
  termsBold: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
    color: 'white',
  },
});