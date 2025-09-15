// Fr Styles Web de l'affichage des cartes de participant a une acitivté. (FrameFigma044)
//  Gb Web styles for the display of participant cards in an activity. (FrameFigma044)
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card: {
    width: 130,
    height: 180,
    borderRadius: 15,
    borderWidth: 1,
    backgroundColor: 'white',
    borderColor: 'grey',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    margin: 3,
  },
  pressable: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginVertical: 10,
    position: 'relative',
    marginTop: -20,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: 'grey',
    borderRadius: 30,
  },
  textName: {
    fontFamily: 'Poppins, sans-serif',
    fontSize: 14,
    fontWeight: 'bold',
    lineHeight: 21,
  },
  bubbleContainer: {
    position: 'absolute',
    top: 0,
    right: -10,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleText: {
    position: 'absolute',
    color: 'white',
    fontSize: 8,
    fontWeight: 'bold',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 110,
    gap: 12,
  },
  buttonContainer: {
    marginTop: 15,
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
  },
    valid:{
        width: 20,
        height: 20,
        borderRadius: 5,
        backgroundColor: 'green',
    }
   
  
});

export default styles;
