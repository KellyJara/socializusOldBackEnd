import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Texte du bouton principal
  // 🇬🇧 Text inside main button
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // 🇫🇷 Style du bouton d’invitation
  // 🇬🇧 Invite button style
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: 30,
    width: 200,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    backgroundColor: '#59C09B',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
