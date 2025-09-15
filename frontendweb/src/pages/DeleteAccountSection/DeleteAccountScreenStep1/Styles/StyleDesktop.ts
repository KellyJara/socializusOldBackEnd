import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: '100%',
    //paddingTop: '3%',
    alignItems: 'center',
    paddingHorizontal: '5%',
    backgroundColor: 'white',
    flexDirection: 'column',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#59c09b',
    alignItems: 'center',
    justifyContent: 'center',
    height:'5%',
  },
  headerTitle: {
    //marginTop: -20,
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    //alignItems:'center',
    //width: '100%', 
  },
   deleteText: {
    fontWeight: '500',
    fontSize: 16,
    //lineHeight: 42,
    textAlign: 'center',
    marginTop:12,
    marginBottom:12,
  },
  deleteAccountText: {
    fontWeight: '600',
    fontSize: 24,
    //lineHeight: 42,
    textAlign: 'center',
  },
  userForm: {
    width: '55%',
    flexDirection: 'column',
    alignItems: 'center', 
  },
  inputContainer: {
    width: '100%', 
    height: 'auto',
    marginBottom: '1%',
    justifyContent: 'center',
    alignItems: 'center', 
  },
suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginTop: 10,
},

suggestionButton: {
    backgroundColor: 'white',
    borderColor: '#59C09B',
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    margin: 5,
  },
  errorText: {
    alignContent: 'center',
    textAlign: 'center',
    color: 'red',
    fontSize: 14,
    marginVertical: 5,
  },
  feedbackText: {
    //fontFamily: 'Poppins',
    fontWeight: '400',
    fontSize: 16,
    //lineHeight: 24,
    letterSpacing: 0,
    textAlign: 'center',
    marginTop: 10,
  },
  input: {
    width: '60%',
    minHeight: 137.92,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'black',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 20,
    alignSelf: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
    gap: 10,
  },
  btnYesNo: {
    width: 60,
    height: 35,
    borderRadius: 11,
    borderWidth: 1,
    marginRight: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnSelectedRed: {
    backgroundColor:'#FF0000',
    borderColor: '#FF0000',
  },
  btnSelectedGreen: {
    backgroundColor:'#59C09B',
    borderColor: '#59C09B',
  },
  buttonTextWhite: {
    color: 'white',
  },
  buttonText: {
    fontSize: 16,
  },
  buttonBold: {
    fontWeight:'bold'
  },
  buttonBigSize: {
    fontSize: 18
  },
  issueButtonContainer: {
    marginTop: 20,
    paddingHorizontal:10
  },
  issueButtonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
    gap: 10,
  },
  issueButton: {
    // width: 123,
    // height: 35,
    flex: 1,
    borderRadius:8,
    borderWidth: 1,
    borderColor: '#404040',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal:5,
    minHeight:35,
  },
  cancelButton: {
    flex: 1,
    borderRadius:3,
    minHeight:42,
    borderWidth: 1,
    borderColor: '#404040',
    justifyContent: 'center',
    alignItems: 'center',
    width: 120,
  },
  deleteButton: {
    flex: 1,
    borderRadius:3,
    minHeight:42,
    borderWidth: 1,
    width: 120,
    borderColor: '#404040',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteCancelButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal:20,
    gap: 15,
    marginBottom:60,
    marginTop:5
  },
});

export default styles;
