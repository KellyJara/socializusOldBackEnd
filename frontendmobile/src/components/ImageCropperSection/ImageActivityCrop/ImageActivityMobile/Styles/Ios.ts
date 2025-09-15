
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    imageContainer: {
      width: 300,
      height: 300,
      borderRadius: 150, // Pour un crop circulaire, modifiable selon les besoins
      overflow: 'hidden',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#eee',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    button: {
      marginVertical: 20,
      backgroundColor: '#59C09B',
      padding: 10,
      borderRadius: 5,
    },
    buttonText: {
      color: 'white',
      textAlign: 'center',
    },
  });
  
  export default styles;