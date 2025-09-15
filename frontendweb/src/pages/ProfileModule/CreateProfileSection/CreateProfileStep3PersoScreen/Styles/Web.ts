import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    flexDirection: 'column',
    width: '100%',
    alignItems: 'center',
  },

  content: {
    maxWidth: 425,
    width: '100%',
    alignItems: 'center',
  },

  addressContent: {
    marginTop: '10%',
    width: '100%',
    alignSelf: 'center',
  },

  btnContainer: {
    marginTop: '10%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  headerError: {
    backgroundColor: 'red',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  comment: {
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 20,
  },
  scrollContainer: {
    width: '100%',
    alignItems: 'center',
  },
});
