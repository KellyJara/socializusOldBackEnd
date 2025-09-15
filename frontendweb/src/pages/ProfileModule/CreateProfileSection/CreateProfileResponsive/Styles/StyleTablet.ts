import {Dimensions, StyleSheet} from 'react-native';

const {width} = Dimensions.get('window');

export default StyleSheet.create({
  layout: {
    flex: 1,
    flexDirection: 'column-reverse',
  },
  rightPanel: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftPanel: {
    width: '100%',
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
    width: '100%',
    alignItems: 'center',
    marginTop: '2.5%',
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
  nickNameContent: {
    alignItems: 'center',
    zIndex: -5,
  },
  nicknameContainer: {
    width: '100%',
    zIndex: -5,
    flexGrow: 1,
    alignSelf: 'center',
  },
  nickNameMessage: {
    textAlign: 'center',
    marginHorizontal: width * 0.01,
  },
  nickName: {
    marginTop: '2%',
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
  comment: {
    marginTop: '1%',
    fontSize: 16,
    width: '100%',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  addressContent: {
    marginTop: '5%',
    width: '100%',
    alignSelf: 'center',
    padding: 20,
  },
});
