import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  progressBarContainer: {
    height: 8,
    width: '100%',
    backgroundColor: 'red',
    borderRadius: 5,
    marginTop: '5%',
    justifyContent:'center',
  },
  progressBar: {
    position: 'absolute',
    height: '100%',
    backgroundColor: 'green',
    borderRadius: 5,
  },
  progressText: {
    position: 'absolute',
    alignSelf:'center',
    fontSize:8,
    fontWeight: 'bold',
    color:'white',
  },
});

export default styles;