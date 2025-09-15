
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    marginTop : 10,
    
  },
  textDescription: {
    marginLeft : 10
  },
  inputContainer: {
    marginTop : 40,
    marginHorizontal : 10,
    marginVertical: 10,       
    gap: 15,
  },
  headerError: {},
  headerErrorText: {},
  btnContainer: {
    width: '90%', // Réduit la largeur pour éviter le collage
    alignSelf: 'center', // Centre le conteneur
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20, // Espace entre les boutons
  },
  
});
