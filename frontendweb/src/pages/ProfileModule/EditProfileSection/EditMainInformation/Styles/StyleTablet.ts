import { StyleSheet } from 'react-native';

const StyleTablet = StyleSheet.create({
  noOutline: {
    //outlineWidth: 0, // Keep as is, it's specific to web and likely doesn't change by device
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingHorizontal: 20, // Add some horizontal padding for tablets
  },
  logoConfidentiality: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 120, // Slightly smaller than desktop
    paddingHorizontal: 15, // Reduced padding
  },
  textConfidential: {
    textAlign: "center",
    color: '#FF0000',
    fontSize: 15, // Slightly smaller
    width: '90%',
    fontWeight: '700',
    marginTop: 2,
  },
  textSecurity: {
    textAlign: "center",
    fontSize: 13, // Slightly smaller
    width: '90%',
  },
  topSectionRow: {
    flexDirection: 'row',
    width: '100%',
    height: 'auto',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 15, // Adjusted padding
    marginBottom: 10,
    marginTop: 10,
  },

  imageColumn: {
    width: '35%', // Make image column slightly smaller on tablet
    alignItems: 'center', // Center image within its column for better balance
    justifyContent: 'flex-start',
    paddingRight: 5, // Reduced padding
  },

  formColumn: {
    width: '65%', // Make form column slightly larger
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingLeft: 5, // Reduced padding
  },
  compte: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '90%', // Adjust width for tablet
    height: '8%', // Adjusted height
    marginBottom: 5,
  },
  editProfileContainer: {
    // Keep as is, likely for positioning children
  },
  profileImageContainer: {
    paddingBottom: '3%', // Reduced padding
    alignItems: 'center',
    justifyContent: "center",
    width: '100%', // Adjust width
    paddingLeft: 0, // Remove left padding if image is centered
  },
  image: {
    width: 150, // Smaller image on tablet
    height: 150, // Smaller image on tablet
    borderRadius: 75, // Adjust for new size
  },
  camera: {
    position: 'absolute',
    top: 115, // Adjust position relative to new image size
    left: 190, // Adjust position relative to new image size
    height: '120%', // Smaller camera icon
    width: '120%', // Smaller camera icon
  },

  ButtonPerso: {
    borderWidth: 1,
    borderTopLeftRadius: 12, // Slightly smaller radius
    borderBottomLeftRadius: 12,
    width: '49%', // Keep side-by-side but allow for slight gap
    height: 35, // Adjusted height
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  textButtonPersoPro: {
    fontSize: 13, // Slightly larger text
    fontWeight: 'bold',
  },
  ButtonPro: {
    borderWidth: 1,
    borderTopRightRadius: 12, // Slightly smaller radius
    borderBottomRightRadius: 12,
    width: '49%', // Keep side-by-side
    height: 35, // Adjusted height
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  userForm: {
    width: '90%', // Wider for tablet
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  inputContainer: {
    width: '100%', // Take full width of formColumn
    height: '12%', // Slightly more compact
    marginBottom: '1%',
    justifyContent: 'center',
  },
  inputLanguage: {
    width: '100%', // Take full width of formColumn
    height: '12%',
    marginBottom: '1%',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13, // Slightly smaller
    fontStyle: 'italic',
    fontWeight: '200',
    lineHeight: 3,
    color: '#C4C4C4',
    marginBottom: 10,
  },
  vectorLangage: {
    width: 22, // Slightly larger icon
    height: 22,
    marginRight: '2%',
  },

  containerWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%', // Take full width of inputContainer
    height: 40, // Slightly smaller height
    borderWidth: 1,
    borderRadius: 20,
    marginTop: '2%', // Adjusted margin
  },
  pickerStyle: {
    width: '75%', // Wider picker
    borderWidth: 0,
    fontSize: 15, // Slightly smaller font
    marginLeft: '3%', // Reduced margin
    marginRight: '3%', // Reduced margin
  },
  flagStyle: {
    width: 22, // Slightly larger flag
    height: 22,
  },
  headerError: {
    backgroundColor: 'red',
    padding: 15, // Smaller padding
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: 16, // Smaller font
    fontWeight: 'bold',
  },
  errorText: {
    alignContent: 'center',
    textAlign: 'center',
    color: 'red',
    fontSize: 13, // Smaller font
    marginVertical: 4, // Smaller margin
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginTop: 8, // Smaller margin
  },
  suggestionText: {
    color: 'blue',
    fontSize: 13, // Smaller font
    marginHorizontal: 4, // Smaller margin
    marginBottom: 4, // Smaller margin
    textDecorationLine: 'underline',
  },
  suggestionButton: {
    backgroundColor: 'white',
    borderColor: '#59C09B',
    borderWidth: 1,
    borderRadius: 4, // Smaller radius
    padding: 6, // Smaller padding
    margin: 4, // Smaller margin
  },
  separator: {
    marginBottom: '1.5%', // Slightly smaller separator
  },

  scrollViewContainer: {
    flexGrow: 1,
    backgroundColor: 'white',
    paddingTop: 15, // Smaller padding
    paddingBottom: 15, // Smaller padding
  },
  labelText: {
    fontWeight: 'bold',
    fontSize: 12, // Slightly smaller
  },
  labelTextDesc: {
    fontSize: 11, // Slightly smaller
    color: '#C4C4C4',
    fontStyle: 'italic',
    marginBottom: 2,
  },
  memberId: {
    color: '#59C09B',
    fontWeight: 'bold',
    fontSize: 15, // Slightly smaller
  },
  elementContainer: {
    // These styles were commented out in desktop, keep them commented or adjust if needed
  },
  input: {
    width: '85%', // Keep this width relative to its parent
    height: 30, // Smaller input height
    marginBottom: '4%', // Reduced margin
  },
  numberContainer: {
    position: 'relative',
    zIndex: 10,
    marginTop: '0.5%', // Reduced margin
  },
  inputDesc: {
    color: '#C4C4C4',
    fontStyle: 'italic',
    fontSize: 11, // Smaller font
    marginBottom: 0,
    paddingTop: 0,
  },
  secondSectionRow: {
    flexDirection: 'row',
    width: '100%',
    height: 'auto',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftSecondColumn: {
    width: '30%', // Slightly smaller left column for tablet
    flexDirection: 'column',
    alignItems: 'center',
    paddingLeft: 5, // Reduced padding
  },
  rightSecondColumn: {
    width: '70%', // Slightly larger right column for tablet
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 5, // Reduced padding
  },
  columnPair: {
    flexDirection: 'column',
    width: '45%', // Adjusted width for better alignment in tablet
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  columnPair2: {
    flexDirection: 'column',
    width: '50%', // Adjusted width for better alignment in tablet
    alignItems: 'flex-start',
    marginBottom: 5,
    marginLeft: 10, // Reduced margin
  },
  ButtonSelection: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    width: '90%', // Adjusted width
    marginBottom: 60, // Reduced margin
  },
  Confidentiality: {
    flexDirection: 'row',
    marginTop: '1.5%', // Reduced margin
    marginLeft: '15%', // Adjusted margin
  },
  containerBottom: {
    marginBottom: '1.5%', // Reduced margin
    marginTop: '0.5%', // Reduced margin
  },
  button: {
    padding: 8, // Smaller padding
    margin: 4, // Smaller margin
    borderRadius: 8, // Smaller radius
    borderWidth: 1,
    borderColor: '#59C09B',
    width: 130, // Smaller button size
    height: 130, // Smaller button size
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 }, // Slightly smaller shadow
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  buttonSelected: {
    backgroundColor: '#59C09B',
  },
  buttonNotSelected: {
    backgroundColor: 'white',
  },
  buttonTextTitle: {
    textAlign: "center",
    fontSize: 16, // Smaller font
    fontWeight: 'bold',
    marginTop: '4%', // Reduced margin
  },
  buttonText: {
    fontSize: 11, // Smaller font
    textAlign: "center",
  },
  buttonSponsorsContainer: {
    width: '80%', // Adjusted width
    height: '20%', // Adjusted height
    borderRadius: 8, // Smaller radius
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 }, // Smaller shadow
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
    marginBottom: '1.5%', // Reduced margin
  },
  buttonSponsors: {
    borderRadius: 8, // Smaller radius
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: '1.5%', // Reduced margin
    alignItems: 'center',
  },
  VectorsContainer: {
    width: 40, // Smaller icon container
    height: 40,
    borderRadius: 20, // Adjusted radius
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Vectors: {
    width: 20, // Smaller icon
    height: 20,
  },
  logoBirthday: {
    width: 22, // Smaller logo
    height: 22,
    marginRight: 8, // Reduced margin
  },
});

export default StyleTablet;