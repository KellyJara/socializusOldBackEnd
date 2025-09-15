import {Dimensions, StyleSheet} from 'react-native';

const {height, width} = Dimensions.get('window');

export default StyleSheet.create({
  layout: {
    flex: 1,
    flexDirection: 'row',
  },
  rightPanel: {
    width: '25%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  leftPanel: {
    width: '75%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  containerAccount: {
    width: '100%',
    marginTop: '10%',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  btnContainer: {
    height: '10%',
    width: '80%',
    alignSelf: 'center',
    verticalAlign: 'middle',
    alignItems: 'center',
    // marginTop: '10%',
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
  nameContent: {
    maxWidth: 425,
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '2%',
    padding: 20,
  },
  lastName: {
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginTop: '8%',
  },
  firstName: {
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center', // Centrer le contenu horizontalement
    paddingHorizontal: 10, // Ajouter un padding pour éviter le collage aux bords
    marginTop: '2%',
  },
  comment: {
    marginTop: '8%',
    fontSize: 16,
    width: '100%',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  nickNameContent: {
    alignItems: 'center',
    zIndex: -5,
  },
  nicknameContainer: {
    width: '90%',
    zIndex: -5,
    flexGrow: 1,
    alignSelf: 'center',
  },
  nickNameMessage: {
    textAlign:'center',
    marginTop: height * 0.02,
    marginBottom: height * 0.001,
    marginHorizontal: width * 0.01,
  },
  nickName: {
    marginTop:'2%',
    width: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginVertical: 5,
    textAlign: 'center',
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
    justifyContent: 'center',
  },
  suggestionText: {
    color: 'blue',
    fontSize: 14,
    marginHorizontal: 5,
    textDecorationLine: 'underline',
  },
  addressContent: {
    marginTop: '10%',
    width: '100%',
    alignSelf: 'center',
  },
});
