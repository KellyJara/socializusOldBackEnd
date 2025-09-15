import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
  },
  top: {
    backgroundColor: 'white',
    width: '100%',
    height: 'auto',
    paddingBottom: '3%',
  },
  middle: {
    backgroundColor: 'white',
    width: '100%',
    height: 'auto',
    alignItems: 'center',
    maxHeight: '15%',
  },
  bottom: {
    backgroundColor: 'white',
    width: '100%',
    height: 'auto',
    bottom: 0,
    paddingBottom: '8%',
  },
  containerButtonBottom: {
    width: '100%',
    height: '5%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'green',
  },
  secretAdressContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    alignSelf: 'center',
    height: '50%',
  },
  textStyle: {
    textAlign: 'center',
    color: '#333',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 20,
    fontWeight: 700,
    marginHorizontal: 20,
    lineHeight: 25,
    marginBottom: 50,
  },
});

export default styles;
