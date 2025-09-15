import {StyleSheet} from 'react-native';

const stylesTablet = StyleSheet.create({
  activityInfos: {
    flex: 1,
    width: '100%',
  },
  buttonsRow: {
    marginTop: 10,
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    marginBottom: 5,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonNav: {
    flex: 1,
    borderRightColor: 'rgb(255, 255, 255)',
    justifyContent: 'center',
    height: 50,
  },
  addressOnlineContainer: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  howToFindUsContainer: {
    flexDirection: 'column',
    marginTop: '10%',
    width: '80%',
    alignSelf: 'center',
    borderTopStartRadius: '25px',
    borderTopEndRadius: '25px',
    overflow: 'hidden',
  },
  howToFindUsTitleContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#59C09B',
  },
  howToFindUsTitle: {
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 25,
    fontWeight: 700,
  },
  howToFindUsTextContainer: {
    padding: 10,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#59C09B',
    alignItems: 'flex-start',
  },
  howToFindUsText: {
    textAlign: 'justify',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 15,
    fontWeight: 700,
  },
  howToFindUsSeeMoreContainer: {
    width: 'auto',
    marginTop: 10,
    alignItems: 'flex-end',
  },
  mapsOnlineIconContainer: {
    height: 253,
    aspectRatio: 16 / 1,
  },
});

export default stylesTablet;