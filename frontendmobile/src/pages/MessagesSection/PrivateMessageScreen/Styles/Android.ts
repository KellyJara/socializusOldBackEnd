import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  headerStyle: {
    height: 70,
    backgroundColor: '#59C09B',
    zIndex: 100,
  },

  main: {
    width: '100%',
    height: '100%',
    position: 'relative',
    backgroundColor: 'red',
    flexDirection: 'column',
  },

  messagesContainer: {
    flex: 1,
    position: 'relative',
    paddingHorizontal: 5,
    backgroundColor: 'white',
  },

  scrollMessagesSection: {
    gap: 10,
    padding: 0,
    position: 'relative',
    flexDirection: 'column',
  },

  scrollViewContentContainer: {
    flexGrow: 1,
  },

  messageDateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#c4c4c497',
  },

  messageDateText: {
    width: 120,
    fontSize: 17,
    color: 'black',
    borderRadius: 10,
    paddingVertical: 4,
    marginHorizontal: 20,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },

  messageCard: {},

  buddleMessageLeading: {
    width: 50,
    height: 50,
    borderRadius: 200,
  },

  footer: {
    bottom: 20,
    left: '0%',
    width: '100%',
    display: 'flex',
    flexWrap: 'nowrap',
    flexDirection: 'row',
    position: 'absolute',
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },

  footerSend: {
    marginLeft: 10,
  },

  footerInput: {
    padding: 10,
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 50,
    backgroundColor: '#EDEDEE',
  },

  viewerModalContainer: {
    right: 0,
    bottom: 0,
    position: 'absolute',
  },
});
