import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  noOutline: {
    //outlineWidth: 0,
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  logoConfidentiality: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 150,
    paddingHorizontal: 20,
  },
  textConfidential: {
    textAlign: "center",
    color: '#FF0000',
    fontSize: 16,
    width:'90%',
    fontWeight: '700',
    marginTop: 2,
    //paddingHorizontal: 20,
  },
  textSecurity: {
    textAlign: "center",
    fontSize: 14,
    width:'90%',
    //paddingHorizontal: 20,
  },
  topSectionRow: {
    flexDirection: 'row',
    width: '100%',
    height: 'auto',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    marginBottom: 10,
    marginTop: 10,
  },

  imageColumn: {
    width: '40%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingRight: 10,
  },

  formColumn: {
    width: '60%',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingLeft: 10,
  },
  compte: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '80%',
    height: '10%',
    marginBottom: 5,
  },
  editProfileContainer: {
  },
  profileImageContainer: {
    paddingBottom: '5%',
    alignItems: 'center',
    justifyContent: "center",
    width: '90%',
    paddingLeft:50,
  },
  image: {
    width: 180,
    height: 180,
    borderRadius: 90,
  },
  camera: {
    position: 'absolute',
    top: 140,
    left: 260,
    height: '150%',
    width: '150%',
  },

  ButtonPerso: {
    borderWidth: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    width: '48%', // Adjusted for side-by-side
    height: 30, // Increased size
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  textButtonPersoPro: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  ButtonPro: {
    borderWidth: 1,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    width: '48%', // Adjusted for side-by-side
    height: 30, // Increased size
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  userForm: {
    width: '80%',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  inputContainer: {
    width: '80%',
    height: '14%', 
    marginBottom: '1%',
    justifyContent: 'center', 
  },
    inputLanguage:{
    width: '80%',
    height: '14%', 
    marginBottom: '1%',
    justifyContent: 'center', 
  },
  label: {
    fontSize: 14,
    fontStyle: 'italic',
    fontWeight: '200',
    lineHeight: 3,
    color: '#C4C4C4',
    marginBottom: 8,
  },
  vectorLangage: {
    width: 20,
    height: 20,
    marginRight:'1%'
    //marginLeft: '3%',
  },

  containerWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    height: 45, // Fixed height for input field itself
    borderWidth: 1,
    borderRadius: 20,
    marginTop:'3%',
    // marginBottom: '5%', // Removed, as inputContainer handles marginBottom
  },
  pickerStyle: {
    width: '70%',
    borderWidth: 0,
    fontSize: 16,
    marginLeft: '5%',
    marginRight: '5%',
  },
  flagStyle: {
    width: 20,
    height: 20,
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
  errorText: {
    alignContent: 'center',
    textAlign: 'center',
    color: 'red',
    fontSize: 14,
    marginVertical: 5,
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  suggestionText: {
    color: 'blue',
    fontSize: 14,
    marginHorizontal: 5,
    marginBottom: 5,
    textDecorationLine: 'underline',
  },
  suggestionButton: {
    backgroundColor: 'white',
    borderColor: '#59C09B',
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    margin: 5,
  },
  separator: {
    marginBottom: '2%',
  },

  scrollViewContainer: {
    flexGrow: 1,
    backgroundColor: 'white',
    paddingTop: 20,
    paddingBottom: 20,
  },
  labelText: {
    fontWeight: 'bold',
    fontSize: 13,
  },
  labelTextDesc: {
    fontSize: 12,
    color: '#C4C4C4',
    //marginLeft: '2%',
    fontStyle: 'italic',
    marginBottom: 2,
  },
  memberId: {
    color: '#59C09B',
    fontWeight: 'bold',
    fontSize: 16,
  },
  elementContainer: {
    //width: '100%',
    //alignItems: 'flex-start',
    //alignSelf: 'flex-start',
    //marginTop: '2%',
  },
  input: {
    width: '85%',
    height: 35,
    marginBottom: '5%',
  },
  numberContainer: {
    position: 'relative',
    zIndex: 10,
    //width: '45%',
    marginTop: '1%',
  },
  inputDesc: {
    color: '#C4C4C4',
    fontStyle: 'italic',
    fontSize: 12,
    marginBottom: 0,
    paddingTop: 0,
  },
    secondSectionRow: {
    flexDirection: 'row',
    width: '100%',
    height: 'auto',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    //paddingHorizontal: 20,
    //marginBottom: 10,
  },
  leftSecondColumn: {
    width: '35%',
    flexDirection: 'column',
    alignItems: 'center',
    //paddingRight: 10,
    paddingLeft: 10,
  },
  rightSecondColumn: {
    width: '65%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 10,
  },
  columnPair: {
    flexDirection: 'column',
    width: '40%',
    alignItems:'flex-start',
    marginBottom: 5, 
  },
  columnPair2: {
    flexDirection: 'column',
    width: '60%',
    alignItems:'flex-start',
    marginBottom: 5,
    marginLeft: 15,
  },
  ButtonSelection:{
    flexDirection: 'column',
    justifyContent:'flex-start',
    width: '90%',
    //alignItems: 'center',
    marginBottom: 80,
  },
  Confidentiality: {
    flexDirection: 'row',
    //alignItems: 'center',
    //width: '90%',
    marginTop: '2%',
    marginLeft: '20%'
  },
  containerBottom: {
    marginBottom: '2%',
    marginTop: '1%',
  },
  button: {
    padding: 10,
    margin: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#59C09B',
    width: 156,
    height: 156,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonSelected: {
    backgroundColor: '#59C09B',
  },
  buttonNotSelected: {
    backgroundColor: 'white',
  },
  buttonTextTitle: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: '5%',
  },
  buttonText: {
    fontSize: 12,
    textAlign: "center",
  },
  buttonSponsorsContainer: {
    width: '90%',
    height: '25%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: '2%',
  },
  buttonSponsors: {
    borderRadius: 10,
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: '2%',
    alignItems: 'center',
  },
  VectorsContainer: {
    width: 48,
    height: 48,
    borderRadius: 50,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Vectors: {
    width: 24,
    height: 24,
  },
  logoBirthday:{
      width: 26,
      height: 26,
      marginRight: 10,  
  },

});

export default styles;