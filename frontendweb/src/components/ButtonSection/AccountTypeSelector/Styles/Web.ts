
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  compte: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '80%',
    height: '10%',
    marginBottom: 5,
  },
  ButtonPerso: {
    borderWidth: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    width: '48%',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  ButtonPro: {
    borderWidth: 1,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    width: '48%',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  ButtonSelected: {
    backgroundColor: '#59C09B', // Your selected color
  },
  textButtonPersoPro: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default styles;