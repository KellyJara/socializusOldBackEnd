import { StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface ButtonStyles {
  actionButton: ViewStyle;
  blockButton: ViewStyle; // Utilisé pour les styles de base du bouton de blocage/déblocage
  buttonText: TextStyle;
}
const StylesAndroid = StyleSheet.create<ButtonStyles>({
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginHorizontal: 5,
    // Styles de base pour les boutons d'action (comme les icônes à côté du texte)
  },
  blockButton: {
    backgroundColor: '#dc3545', // Couleur rouge pour "Bloquer" ou "Débloquer"
    // Styles spécifiques pour le bouton de blocage/déblocage
  },
  buttonText: {
    color: 'white',
    marginLeft: 5,
    fontWeight: 'bold',
    // Styles pour le texte des boutons
  },
});

export default StylesAndroid;