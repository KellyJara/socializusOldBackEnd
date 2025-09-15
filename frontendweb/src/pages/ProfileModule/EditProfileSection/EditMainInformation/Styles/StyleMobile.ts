// Styles/Mobile.ts (for EditMainInformation)
import { StyleSheet} from 'react-native';


const StyleMobile = StyleSheet.create({
    noOutline: {
    outlineWidth: 0,
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingHorizontal: 5, // Reduced padding for mobile
  },
  logoConfidentiality: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 160, // Slightly reduced height
    paddingHorizontal: 5,
    marginBottom: 5,
  },
  textConfidential: {
    textAlign: "center",
    color: '#FF0000',
    fontSize: 14, // Smaller font size
    width: '95%', // Wider for mobile
    fontWeight: '700',
    marginTop: 5,
  },
  textSecurity: {
    textAlign: "center",
    fontSize: 12, // Smaller font size
    width: '95%', // Wider for mobile
    marginTop: 5,
  },
  topSectionRow: {
    flexDirection: 'column', // Stack columns on mobile
    width: '100%',
    alignItems: 'center', // Center content when stacked
    paddingHorizontal: 0, // No horizontal padding here, handled by container
    marginBottom: 20,
    marginTop: 10,
  },
  imageColumn: {
    width: '100%', // Full width when stacked
    alignItems: 'center', // Center the image
    paddingRight: 0,
    marginBottom: 20, // Space between image and form
  },
  formColumn: {
    width: '100%', // Full width when stacked
    flexDirection: 'column',
    alignItems: 'center', // Center form elements
    paddingLeft: 0,
  },
  compte: {
    flexDirection: 'column', // Stack account type selector on mobile
    justifyContent: 'center', // Center horizontally
    alignItems: 'center',
    width: '100%', // Full width for account type selector
    marginBottom: 15,
  },
  profileImageContainer: {
    paddingBottom: '0%', // Reduced padding
    alignItems: 'center',
    justifyContent: "center",
    width: '100%', // Take full width
    paddingLeft: 0, // No left padding
  },
  image: {
    width: 150, // Smaller image
    height: 150, // Smaller image
    borderRadius: 75,
  },
  camera: {
    position: 'absolute',
    top: 110, // Adjusted position for smaller image
    left: '55%', // Center relative to image
    height: 'auto', // Auto height
    width: 'auto', // Auto width
  },

  // Note: ButtonPerso/ButtonPro styles might need to be adjusted within AccountTypeSelector component
  // if they are defined there, or here if they are directly applied.
  ButtonPerso: {
    borderWidth: 1,
    borderRadius: 15, // Use full rounded corners instead of specific sides
    width: '90%', // Full width for buttons
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10, // Space when stacked
  },
  textButtonPersoPro: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  ButtonPro: {
    borderWidth: 1,
    borderRadius: 15, // Use full rounded corners
    width: '90%', // Full width
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  userForm: {
    width: '95%', // Adjust user form width
    flexDirection: 'column',
    alignItems: 'center', // Center inputs
  },
  inputContainer: {
    width: '90%', // Inputs take full width of userForm
    height: 'auto', // Auto height
    marginBottom: 15, // More space between inputs
    justifyContent: 'center',
    flexDirection: 'row',
  },
  inputLanguage:{
    width: '80%', // Inputs take full width of userForm
    //height: '30%', // Auto height
    marginBottom: 15, // More space between inputs
    justifyContent: 'flex-start',
    flexDirection: 'column',
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 12, // Smaller font
    fontStyle: 'italic',
    fontWeight: '200',
    lineHeight: 1.5, // Adjusted line height
    color: '#C4C4C4',
    marginBottom: 5,
    textAlign: 'center', // Center label
  },
  vectorLangage: {
    width: 18,
    height: 18,
    marginRight: '2%',
  },
  containerWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%', // Take full inputContainer width
    height: 40, // Slightly smaller height
    borderWidth: 1,
    borderRadius: 20,
    marginTop: 5,
  },
  pickerStyle: {
    width: '75%', // Adjusted width for picker
    borderWidth: 0,
    fontSize: 14,
    marginLeft: '5%',
    marginRight: '5%',
  },
  flagStyle: {
    width: 18,
    height: 18,
  },
  headerError: {
    backgroundColor: 'red',
    padding: 10, // Smaller padding
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: 16, // Smaller font size
    fontWeight: 'bold',
  },
  errorText: {
    alignContent: 'center',
    textAlign: 'center',
    color: 'red',
    fontSize: 12,
    marginVertical: 3,
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center', // Center suggestions
    marginTop: 5,
  },
  suggestionText: {
    color: 'blue',
    fontSize: 12,
    marginHorizontal: 3,
    marginBottom: 3,
    textDecorationLine: 'underline',
  },
  suggestionButton: {
    backgroundColor: 'white',
    borderColor: '#59C09B',
    borderWidth: 1,
    borderRadius: 5,
    padding: 6, // Smaller padding
    margin: 3, // Smaller margin
  },
  separator: {
    marginBottom: '1%',
  },
  scrollViewContainer: {
    flexGrow: 1,
    backgroundColor: 'white',
    paddingTop: 10,
    paddingBottom: 10,
  },
  labelText: {
    fontWeight: '500',
    fontSize: 13, // Smaller font
    //marginTop: 40,
  },
  labelTextDesc: {
    fontSize: 10, // Smaller font
    color: '#C4C4C4',
    fontStyle: 'italic',
    marginBottom: 2,
    textAlign: 'center', // Center description
  },
  memberId: {
    color: '#59C09B',
    fontWeight: 'bold',
    fontSize: 16, // Smaller font
  },
  elementContainer: {
    // These might not be directly used if parent containers handle layout
  },
  input: {
    width: '100%', // Full width for inputs
    height: 40, // Adjusted height
    marginBottom: 15,
  },
  numberContainer: {
    position: 'relative',
    zIndex: 10,
    width: '100%', // Full width
    marginTop: 0, // Removed top margin
    marginBottom: 15, // Add bottom margin
  },
  inputDesc: {
    color: '#C4C4C4',
    fontStyle: 'italic',
    fontSize: 10,
    marginBottom: 0,
    paddingTop: 0,
  },
  secondSectionRow: {
    flexDirection: 'column', // Stack sections on mobile
    width: '100%',
    alignItems: 'center', // Center content
    paddingHorizontal: 0,
    marginBottom: 20,
  },
  leftSecondColumn: {
    width: '100%', // Full width
    flexDirection: 'column',
    alignItems: 'center', // Center content
    paddingRight: 0,
    paddingLeft: 0,
    marginBottom: 10, // Space between language selector and next section
  },
  rightSecondColumn: {
    flexDirection: 'column', // Stack elements in this column
    width: '100%', // Full width
    alignItems: 'center', // Center content
    paddingLeft: 0,
  },
  columnPair: {
    flexDirection: 'column', // Stack elements within this pair
    width: '90%', // Full width
    alignItems: 'center', // Center content
    marginBottom: 15,
  },
  columnPair2: {
    flexDirection: 'column', // Stack elements within this pair
    width: '90%', // Full width
    alignItems: 'center', // Center content
    marginBottom: 15,
    marginLeft: 0, // No left margin
  },
  ButtonSelection: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    width: '95%', // Slightly wider
    alignItems: 'center', // Center the confidentiality options
    marginBottom: 110,
  },
  Confidentiality: {
    flexDirection: 'row',
    fontSize: 16,
    alignItems: 'center',
    width: '90%', // Adjust width for mobile rows
    marginTop: 10, // More spacing
    marginLeft: 0, // Remove left margin
    justifyContent: 'flex-start', // Distribute items
  },
  containerBottom: {
    marginBottom: '2%',
    marginTop: '1%',
  },
  button: {
    padding: 8,
    margin: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#59C09B',
    width: 140, // Smaller button size
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 }, // Smaller shadow
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
  },
  buttonSelected: {
    backgroundColor: '#59C09B',
  },
  buttonNotSelected: {
    backgroundColor: 'white',
  },
  buttonTextTitle: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: '3%',
  },
  buttonText: {
    fontSize: 10,
    textAlign: "center",
  },
  buttonSponsorsContainer: {
    width: '95%', // Wider
    height: 150, // Smaller height
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    shadowColor: '#000000ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
    marginBottom: '2%',
  },
  buttonSponsors: {
    borderRadius: 8,
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRowContainer: {
    flexDirection: 'column', // Stack rows for mobile
    justifyContent: 'center',
    marginBottom: '2%',
    alignItems: 'center',
  },
  VectorsContainer: {
    width: 40, // Smaller icon container
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Vectors: {
    width: 24, // Smaller icon
    height: 24,
  },
  logoBirthday: {
    width: 24, // Smaller logo
    height: 24,
    marginRight: 8,
  },
});

export default StyleMobile;