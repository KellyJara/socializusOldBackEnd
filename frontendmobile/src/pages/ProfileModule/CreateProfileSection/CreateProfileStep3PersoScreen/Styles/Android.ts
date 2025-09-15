import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    flexDirection: 'column',
    width: '100%',
    alignItems: 'center',
  },

  content:{
    width:450,
    alignItems:'center',
  },

  addressContent: {
    marginTop: '15%',
    width: '90%',
  },

  btnContainer: {
    marginTop:'25%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    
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
  }
});