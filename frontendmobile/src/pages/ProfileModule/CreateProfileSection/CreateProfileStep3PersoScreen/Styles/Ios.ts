import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'space-between', // Gère la position verticale
    alignItems: 'center',            // ✅ Centre horizontalement les enfants
  },   

  content:{
    width:450,
    alignItems:'center',
  },
  
  addressContent: {
    marginTop: height * 0.1, // Adjusted to 5% of screen height
    width: '80%',
  },
  btnContainer: {
    width: '95%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: height * 0.07, // 🔥 Espacement en bas de l’écran
    alignSelf: 'center',
  },  
  headerError: {
    backgroundColor: 'red',
    padding: height * 0.025, // Adjusted to 2.5% of screen height
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: width * 0.045, // Adjusted to 4.5% of screen width
    fontWeight: 'bold',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: height * 0.03,
  },
  comment: {
    marginTop: height * 0.02,
    fontSize: width * 0.035,
    width: '100%',
    textAlign: 'center',
    alignSelf: 'center',
  },
  
});
