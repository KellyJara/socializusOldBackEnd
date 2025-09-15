import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  mainContainer: {
    overflow: 'hidden',
    paddingVertical: 15,
    position: 'relative',
    height: '100%',
    paddingLeft: 21,
  },

  floatingButtonAction: {
    width: 40,
    right: 10,
    height: 40,
    bottom: '15%',
    padding: 30,
    borderRadius: 500,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#59C09B',
  },

  unAvailableChatConatiner: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },

  unAvailableChat: {
    fontSize: 17,
    fontWeight: 'bold',
  },

  spinnerContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
