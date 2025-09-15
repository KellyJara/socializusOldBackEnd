import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center', // Centre horizontalement tous les enfants
  },
  content:{
    width: 450,
  },

  addressContent: {
    marginTop: height * 0.05,
    width: '90%',
    alignSelf: 'center', // Centre le contenu horizontalement
   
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
  btnContainer: {
    flexDirection: 'row',         
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: height * 0.06,
    justifyContent:'space-between',
    marginTop: height * 0.05,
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
  headerError: {
    backgroundColor: 'red',
    padding: height * 0.025,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: width * 0.045,
    fontWeight: 'bold',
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
  scrollContainer: {
  flexGrow: 1,
  justifyContent: 'space-between',
  padding: 20,
},
});