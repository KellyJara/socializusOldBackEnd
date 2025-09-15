import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  mainContainer: {
    overflow: 'hidden',
    paddingVertical: 15,
    position: 'relative',
    height: '100%',
    paddingHorizontal: 21,
  },

  floatingButtonAction: {
    width: 50,
    right: 10,
    height: 50,
    bottom: 10,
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
