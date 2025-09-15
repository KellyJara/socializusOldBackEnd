// Styles/Mobile.ts (for EditProfileStep3Screen)
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 15, // Add some padding on mobile
  },
  scrollViewContainer: {
    flex: 1,
    //paddingLeft: 0, // Remove left padding, handled by container
    //: 0, // Remove right padding, handled by container
    //paddingBottom: 0, // Add some bottom padding for scroll view
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    //alignItems: 'center',
    //justifyContent: 'center',
    //marginBottom: 10, // Adjusted margin for mobile
    //height: 50, // Fixed height for header
    width: '100%', // Ensure header spans full width
    //position: 'absolute', // Make it sticky at the top
    //top: 0,
    //left: 0,
    //zIndex: 10, // Ensure it's above other content
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    //fontSize: 18,
  },
  firstSection: {
    width: '100%',
    flexDirection: 'column', // Stack sections vertically
  },
  description: {
    flexDirection: 'column',
    width: '100%', // Full width
    marginBottom: 20, // Space between description and languages
  },
  langue: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    width: '100%', // Full width
  },
  sectionTitle: {
    fontSize: 16, // Smaller font size
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center', // Center titles
  },
  sectionTitle2: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    marginTop: 15, // Add top margin for separation
  },
  sectionTitle4: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  inputMoreOnYou: {
    width: '100%', // Full width
    justifyContent: 'center',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 10,
    paddingTop: 10, // Adjusted padding
    paddingBottom: 10, // Adjusted padding
    color: 'grey',
    minHeight: 100, // Min height for multiline input
    textAlignVertical: 'top', // Align text to top for multiline
  },
  topicTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20, // More space
    marginBottom: 10,
  },
  sectionTitle3: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  activitiesContainer: {
    width: '100%', // Full width
    marginBottom: '25%',
    marginLeft: 0, // Remove left margin
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center', // Center items for better distribution
    color: 'black',
  },
  activityCard: {
    width: '20%', // Adjust width for 3 columns on mobile (approx. 30% - margin)
    marginVertical: 8, // Increased vertical margin
    marginHorizontal: '2.5%', // Horizontal margin for spacing
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2}, // Smaller shadow
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
    paddingVertical: 10, // Add vertical padding to cards
  },
  activityTitle: {
    marginBottom: 3,
    fontSize: 11, // Smaller font for activities
    paddingTop: 3,
    textAlign: 'center', // Center text
  },
  flagsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    justifyContent: 'center', // Center flags
  },
  flagWrapper: {
    width: '18%', // Adjust width for 4-5 flags per row
    marginVertical: 5,
    marginHorizontal: '1%', // Add horizontal margin
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#59C09B',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
    paddingVertical: 5, // Add vertical padding
  },
  flagWrapperSelected: {
    backgroundColor: '#59C09B',
  },
  persoContainer: {
    flexDirection: 'column-reverse', // Stack sections vertically
    justifyContent: 'flex-start',
    width: '100%', // Full width
    height: 'auto', // Auto height
    marginBottom: 20,
  },
  sectionGroup: {
    flexDirection: 'column', // Stack title and buttons
    marginTop: 15, // Space between groups
    width: '100%',
    alignItems: 'center', // Center content
  },
  sectionPerso: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10, // Space between title and buttons
    textAlign: 'center',
    marginRight: 0, // Remove right margin
  },
  buttonGroup: {
    flexDirection: 'column', // Stack buttons vertically for 3-button group
    justifyContent: 'center', // Center buttons
    width: '100%',
    alignItems: 'center',
  },
  buttonGroup2: {
    flexDirection: 'row', // Stack buttons vertically for 4-button group
    justifyContent: 'center',
    width: '100%',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    justifyContent: 'center',
    marginLeft: 0, // Remove left margin
    marginTop: 8, // Space between buttons
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#59C09B',
    width: '80%', // Make buttons wider
    height: 45, // Fixed height for buttons
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  button2: {
    marginLeft: 5, // Remove left margin
    marginRight: 5,
    marginTop: 8,
    backgroundColor: 'white',
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#59C09B',
    width: '40%', // Make buttons wider
    height: 45,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
    justifyContent: 'center',
  },
  buttonSelected: {
    backgroundColor: '#59C09B',
  },
  buttonText: {
    fontSize: 14, // Slightly smaller font
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'black',
  },
  buttonTextSelected: {
    color: 'white',
  },
  studyContainer: {},
});
