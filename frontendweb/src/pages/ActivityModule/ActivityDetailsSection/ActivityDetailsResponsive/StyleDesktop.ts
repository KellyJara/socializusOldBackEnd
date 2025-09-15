import {Dimensions, StyleSheet} from 'react-native';

const {height} = Dimensions.get("window");

const stylesDesktop = StyleSheet.create({
  mainContainer: {
    backgroundColor: '#ffffffff',
  },
  drawerContainer: {
    width: 300,
    height: '100%',
    backgroundColor: '#fff',
    borderRightColor: 'white',
    borderRightWidth: 2,
  },
  splitDisplay: {
    flex: 1,
    flexDirection: 'row',
  },
  activityInfos: {
    flex: 1,
    width: '70%',
    borderRightWidth: 2,
    borderRightColor: 'gray',
  },
  activityAddressComments: {
    flexDirection: 'column',
    width: '30%',
    height: height * 0.925,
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
    fontSize: 20,
    fontWeight: 700,
  },
  addressFooterContainer: {
    marginBottom: -25,
    overflow: 'hidden',
  },
  mapsOnlineIconContainer: {
    height: 253,
    aspectRatio: 16 / 1,
  },
  secretAddressContainer: {
    width: '70%',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    height: '50%',
  },
  secretAddress: {
    textAlign: 'center',
    color: '#333',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 17,
    fontWeight: 600,
    marginHorizontal: 20,
    lineHeight: 25,
    marginBottom: 50,
  },
  howToFindUsContainer: {
    flexDirection: 'column',
  },
  howToFindUsTitleContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#59C09B',
  },
  howToFindUsTitle: {
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 20,
    fontWeight: 700,
  },
  howToFindUsTextContainer: {
    padding: 10,
    backgroundColor: '#ffffff',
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
    alignItems: 'flex-end',
  },
  commentsTitleContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#59C09B',
  },
  commentsTitle: {
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 20,
    fontWeight: 700,
  },
  commentsContainer: {
    paddingBottom: 5,
    overflow: 'hidden',
  },
  messageContainer: {
    flexDirection: 'column',
    overflow: 'hidden',
    height: 241,
  },
  commentsSeeMoreButton: {
    marginTop: -10,
    width: 'auto',
    justifyContent: 'flex-end',
    height: '1%',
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
  buttonsRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 5,
  },
  buttonNav: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 5,
    borderRadius: 10,
  },
  buttonContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  titleText: {
    textAlign: 'center',
    color: 'black',
    fontWeight: 600,
    fontFamily: 'Poppins, sans-serif',
  },
  arrowDown: {
    width: 30,
    height: 30,
  },
});

export default stylesDesktop;
