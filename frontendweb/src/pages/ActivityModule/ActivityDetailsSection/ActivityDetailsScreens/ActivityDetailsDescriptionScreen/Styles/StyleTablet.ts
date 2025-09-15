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
justifyContent:'center'  },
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
  mainContainer: {
    flex: 1,
    backgroundColor: '#ffffffff',
    height: 'auto',
  },
  splitDisplay: {
    flex: 1,
    flexDirection: 'row',
  },
  activityAddressComments: {
    flexDirection: 'column',
    width: '30%',
    height: '100%',
    position: 'static',
  },
  activityTitleContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#D9D9D9',
  },
  activityTitleText: {
    fontFamily: 'Poppins, sans-serif',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 25,
  },
  activityDateContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#ffffffff',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  activityStartHourDateContainer: {
    fontFamily: 'Poppins, sans-serif',
    color: 'white',
    borderWidth: 2,
    borderColor: 'black',
    borderStyle: 'solid',
    borderRadius: 5,
    marginRight: 5,
    padding: 2,
  },
  activityStartHour: {
    backgroundColor: 'black',
    color: 'white',
    fontSize: 15,
    fontWeight: 700,
  },
  activityDate: {
    color: 'black',
    fontSize: 15,
    fontWeight: 600,
  },
  addressTitleContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#59C09B',
  },
  addressTitle: {
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 25,
    fontWeight: 700,
  },
  commentsTitleContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#59C09B',
  },
  commentsTitle: {
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 25,
    fontWeight: 700,
  },
  commentsContainer: {
    flex: 1,
    paddingBottom: 5,
    overflow: 'hidden',
  },
  messageContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  commentsSeeMoreButton: {
    width: 'auto',
    justifyContent: 'flex-end',
    height: '1%',
  },
  addressFooterContainer: {
    marginBottom: -25,
    overflow: 'hidden',
  },
  imageDescriptionContainer: {
    flexDirection: 'row',
    flex: 1,
    padding: 5,
    width: '100%',
    justifyContent: 'space-between',
  },
  activityImageOrgaContainer: {
    width: '47.5%',
  },
  activityImage: {
    flex: 1,
    aspectRatio: 16 / 1,
  },
  descriptionContainer: {
    width: '50%',
  },
  descriptionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  descriptionText: {
    fontWeight: 900,
    fontSize: 15,
    lineHeight: 19,
    fontFamily: 'Poppins, sans-serif',
    color: 'rgb(99 99 99)',
    minHeight: '70%',
    aspectRatio: 16 / 1,
  },
  buttonTranslateContainer: {
    flexDirection: 'row-reverse',
    padding: 10,
  },
  buttonTranslate: {
    width: 100,
    height: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    top: '5%',
  },
  buttonContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  arrowDown: {
    width: 30,
    height: 30,
  },
  bottom : {
         backgroundColor: 'white',
        width: '100%',
        bottom: 0,
        paddingVertical: 20,
  }
});

export default stylesTablet;
