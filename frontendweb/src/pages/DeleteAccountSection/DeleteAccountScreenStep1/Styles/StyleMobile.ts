// Styles/Mobile.ts
import { StyleSheet } from 'react-native';

const StyleMobile = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%', // Mobile width
  },
  headerRow: {
    // This will not be used as the header is removed on mobile,
    // but keeping it here for completeness if you decide to show it later
    // or for consistency in style object structure.
    flexDirection: 'row',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    //paddingVertical: 15,
    width: '100%',
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    textAlign: 'center',
    width: '100%',
  },
  deleteText: {
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 20,
    paddingHorizontal: 15,
  },
  userForm: {
    width: '100%', // Take full width
    alignItems: 'center', // Center inputs
    marginBottom: 20,
  },
  inputContainer: {
    width: '90%', // Adjust width for mobile inputs
    marginBottom: 15,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
    textAlign: 'left', // Ensure error text aligns under the input
    width: '100%',
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
  },
  suggestionButton: {
    padding: 8,
    backgroundColor: '#eee',
    borderRadius: 5,
    marginRight: 5,
    marginBottom: 5,
  },
  deleteAccountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
    textAlign: 'center',
  },
  feedbackText: {
    fontSize: 14,
    //color: '#555',
    marginBottom: 10,
    textAlign: 'center',
    paddingHorizontal: 15,
  },
  input: {
    width: '90%',
    minHeight: 100, // Make feedback input larger
    //borderColor: 'grey',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top', // For multiline on Android
    marginBottom: 20,
    fontSize: 14,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    marginBottom: 20,
  },
  btnYesNo: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#59c09b',
    alignItems: 'center',
    flex: 1, // Take equal space
    marginHorizontal: 5, // Small gap between buttons
  },
  btnSelectedGreen: {
    backgroundColor: '#59c09b',
    borderColor: '#59c09b',
  },
  btnSelectedRed: {
    backgroundColor: 'red',
    borderColor: 'red',
  },
  buttonText: {
    fontSize: 14,
    color: '#59c09b', // Default color
  },
  buttonBold: {
    fontWeight: 'bold',
  },
  buttonTextWhite: {
    color: 'white',
  },
  issueButtonContainer: {
    width: '90%',
    marginBottom: 20,
  },
  issueButtonRow: {
    flexDirection: 'column', // Stack buttons vertically on mobile
    justifyContent: 'space-between',
    marginBottom: 10, // Space between rows
  },
  issueButton: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    marginBottom: 10, // Space between stacked buttons
    width: '100%', // Full width for each button
  },
  deleteCancelButtonRow: {
    flexDirection: 'column', // Stack delete/cancel vertically
    width: '90%',
    marginBottom: 30,
  },
  cancelButton: {
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10, // Space between buttons
    width: '100%',
  },
  deleteButton: {
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  buttonBigSize: {
    fontSize: 16,
  },
});

export default StyleMobile;