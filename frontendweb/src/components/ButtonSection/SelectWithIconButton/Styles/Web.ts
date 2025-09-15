import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#F7F7F7',
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    gap: 15,
  },
    // Style de bouton selected
    selectedContainer: {
      backgroundColor: '#59C09B',
    },

  Vectorsection: {
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 50,
    width: 38,
    height: 38,
  },
  textSection: {
    justifyContent: 'center'
  },
  text: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
  }
})

export default styles;