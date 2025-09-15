import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  headerStyle: {
    backgroundColor: '#59c09b',
    height: '10%',
    justifyContent: 'space-between',
  },
  customizedHeader: {},
  image: {},
  receiverName: {},
  main: {
    flex: 1,
  },
  messagesContainer: {},
  scrollMessagesSection: {},
  scrollViewContentContainer: {},
  messageDateContainer: {
  },
  messageDateText: {
    fontFamily: 'Poppins, sans-serif',
    textAlign: 'center',
    fontWeight: 600,
    fontSize: 15
  },
  messageCard: {},
  buddleMessageLeading: {},
  footerAttachment: {
    flexDirection: 'row',
    width: "7%",
    overflow: 'hidden',
    justifyContent: 'center'
  },
  footerAttachmentIcon : {
    height: 50
  },
  footer: {
    width: '100%',
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    bottom: '2%',
    position: 'absolute',
  },
  footerInput: {
    width: '100%',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 15,
    color: 'rgba(144, 144, 144, 1)',
    fontWeight: 700
  },
  footerInputContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: '#d8d8d8ff',
    padding: 15,
    borderRadius: 25,
    width: '75%',
  },
});
