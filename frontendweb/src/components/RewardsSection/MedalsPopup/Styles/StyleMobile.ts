import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal de la popup. Taille et alignement réduits pour mobile.
  // 🇬🇧 Main popup container. Reduced size and alignment for mobile.
  container: {
    marginTop: '20%', // Plus de marge supérieure pour éviter le haut de l'écran
    width: '95%', // Prend plus d'espace horizontal sur mobile pour mieux utiliser l'écran
    // maxWidth: 400, // Peut être retiré ou ajusté si vous voulez une limite sur de très grands téléphones/tablettes, mais souvent non nécessaire
    backgroundColor: '#f0f0f0',
    borderRadius: 10, // Rayon de bordure légèrement réduit
    padding: 15, // Padding réduit
    alignSelf: 'center',
    alignItems: 'center',
    elevation: 8, // Ombre légèrement moins prononcée
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 }, // Ombre ajustée
    shadowOpacity: 0.25, // Ombre ajustée
    shadowRadius: 4, // Ombre ajustée
  },

  titleContainer: {
    marginBottom: 10, // Marge inférieure réduite
  },

  title: {
    fontSize: 18, // Taille de police légèrement réduite
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 🇫🇷 Boutons compacts, ajustés pour le mobile.
  // 🇬🇧 Compact buttons, adjusted for mobile.
  button: {
    backgroundColor: 'white',
    borderRadius: 8, // Rayon de bordure légèrement réduit
    paddingVertical: 10, // Padding vertical réduit
    paddingHorizontal: 12, // Padding horizontal réduit
    marginBottom: 8, // Marge inférieure réduite
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    elevation: 2, // Ombre réduite
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, // Ombre ajustée
    shadowOpacity: 0.1, // Ombre ajustée
    shadowRadius: 1.5, // Ombre ajustée
  },

  buttonContainer: {
    // 🇫🇷 Ce style est toujours redondant, mais ajusté si besoin.
    // 🇬🇧 This style is still redundant, but adjusted if needed.
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  textContainer: {
    flex: 1,
    paddingLeft: 8, // Padding réduit
  },

  // 🇫🇷 Image plus petite
  // 🇬🇧 Smaller image
  imgBord: {
    width: 50, // Taille réduite
    height: 50, // Taille réduite
    borderRadius: 25, // Reste ronde pour correspondre à la taille réduite
  },

  // 🇫🇷 Styles de texte et séparateurs simplifiés, ajustés pour la taille plus petite.
  // 🇬🇧 Simplified text and separator styles, adjusted for smaller size.
  goldText: {
    fontSize: 14, // Taille de police réduite
    fontWeight: 'bold',
    color: '#FFD700',
  },
  rubyText: {
    fontSize: 14, // Taille de police réduite
    fontWeight: 'bold',
    color: '#E84857',
  },
  emeraldText: {
    fontSize: 14, // Taille de police réduite
    fontWeight: 'bold',
    color: '#42DB71',
  },
  diamondText: {
    fontSize: 14, // Taille de police réduite
    fontWeight: 'bold',
    color: '#7ACEFA',
  },

  separatorG: {
    borderTopWidth: 0.8, // Épaisseur réduite
    borderTopColor: '#FFD700',
    width: '75%', // Largeur légèrement réduite
    marginVertical: 8, // Marge verticale réduite
    alignSelf: 'center',
  },
  separatorR: {
    borderTopWidth: 0.8,
    borderTopColor: '#E84857',
    width: '75%',
    marginVertical: 8,
    alignSelf: 'center',
  },
  separatorE: {
    borderTopWidth: 0.8,
    borderTopColor: '#42DB71',
    width: '75%',
    marginVertical: 8,
    alignSelf: 'center',
  },
  separatorD: {
    borderTopWidth: 0.8,
    borderTopColor: '#7ACEFA',
    width: '75%',
    marginVertical: 8,
    alignSelf: 'center',
  },

  button2: {
    backgroundColor: '#007AFF',
    borderRadius: 6, // Rayon de bordure réduit
    paddingVertical: 8, // Padding vertical réduit
    paddingHorizontal: 15, // Padding horizontal réduit
    marginTop: 12, // Marge supérieure réduite
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14, // Taille de police réduite
  },
  buttonClose: {
    backgroundColor: '#007AFF', // Garde la même couleur pour la cohérence
  },
});

export default styles;