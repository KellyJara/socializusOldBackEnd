import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flexDirection: 'column',
    width: 450,
    height: 850,
    alignSelf: 'center',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'white',
    gap: 5,
    borderRadius: 20,
    top: '22%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4.65,
    elevation: 8,
  },
  containerUp: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    height: '5%',
    margin: '2%',
    position: 'relative',
    justifyContent: 'space-between'
  },
  select: {
    fontSize: 16,
    fontWeight: '600',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 30,
    padding: 3,
  },
  option: {
    textAlign: 'left',
    color: 'white',
    backgroundColor: 'gray',
    borderRadius: 30
  },
  modalTitleContainer: {
    alignItems: 'center',
    width: '100%',
    height: 'auto',
    position: 'relative',
    marginTop: '3%',
    marginBottom: '5%'
  },
  textOneChatModal: {
    fontFamily: 'Poppins',
    fontSize: 22,
    color: 'black',
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 33,
    position: 'relative'
  },
  textInputContainer: {
    alignItems: 'center',
    width: '100%',
    height: 'auto',
    position: 'relative',
    marginBottom: '10%'
  },
  textTwoChatModal: {
    fontFamily: 'Poppins',
    fontSize: 16,
    color: 'black',
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 24,
    position: 'relative',
    right: '12%'
  },
  textInput: {
    width: '85%',
    borderWidth: 1,
    borderRadius: 5,
    position: 'relative',
    padding: 10
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    height: 'auto',
    width: '100%'
  },
  middleChat: {
    width: '100%',
    height: '75%',
    padding: '2%',
    marginVertical: '2%',
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '90%'
  },
  bottomTextInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '80%',
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: 'lightgray',
    borderRadius: 50,
  },
  BottomTextInput: {
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '500',
    color: 'gray',
    marginHorizontal: 10
  },
  send: {
    backgroundColor: '#59C09B',
    borderRadius: 100,
    padding: 10
  },
});
