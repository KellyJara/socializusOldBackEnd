import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  top: {
    backgroundColor: 'antiquewhite',
    paddingTop: 40,
    width: '100%',
    height: '40%',
  },
  middle: {
    backgroundColor: 'yellow',
    width: '100%',
    height: '50%',
  },
  bottom: {
    backgroundColor: 'antiquewhite',
    width: '100%',
    height: '10%',
    position: 'absolute',
    bottom: 0,
    paddingTop: 40,
  },
  containerButtonBottom: {
    width: '100%',
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'green',
  },
  secretChatContainer: {
    width: '70%',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    height: '50%',
  },
  secretChatText: {
    textAlign: 'center',
    color: '#333',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 17,
    fontWeight: 600,
    marginHorizontal: 20,
    lineHeight: 25,
    marginBottom: 50,
  },
});

export default styles;
