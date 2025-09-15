// StyleDesktop.ts
import {StyleSheet} from "react-native";

const StyleMobile = StyleSheet.create({
  levelCard: {
    width: '45%',
    //height: 180,
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1, // Bordure par défaut pour les cartes
    borderColor: '#ddd', // Couleur de bordure par défaut
    //padding: 1, // Le padding peut affecter l'aspect ratio
    alignItems: 'center',
    justifyContent: 'center',
    margin: '1%',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 2,
  },
  lockedLevelCard: {
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    opacity: 0.7,
    // Vous pouvez définir ici une bordure spécifique pour les cartes verrouillées
    // Si non défini ici, elles prendront la bordure par défaut de levelCard.
    borderColor: '#AAAAAA', // Exemple de couleur de bordure pour les cartes verrouillées
    borderWidth: 1, // Exemple d'épaisseur pour les cartes verrouillées
  },
  levelCardTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    // La couleur par défaut du titre si non débloqué ou non spécifique sera le noir standard
  },
  lockedLevelCardTitle: {
    color: '#777', // Couleur du titre si verrouillé
  },
  levelCardImage: {
    width:'auto', // Garde l'image flexible
    height:'auto', // Garde l'image flexible
    // Pour que l'image reste visible dans la carte, il est souvent utile de lui donner des dimensions max
    maxWidth: '80%', // Limite la largeur de l'image
    maxHeight: '50%', // Limite la hauteur de l'image
    resizeMode: 'contain',
  },
  levelCardGold: {
    fontWeight: 'bold',
    color:'#d3be48ff', // Couleur du texte Gold
    fontSize: 16,
  },
  levelCardRuby: {
    fontWeight: 'bold',
    color:'#a03f3fff', // Couleur du texte Ruby
    fontSize: 16,
  },
  levelCardEmerald: {
    color:'#2fd461ff', // Couleur du texte Emerald
    fontWeight: 'bold',
    fontSize: 16,
  },
  levelCardDiamond: {
    color:'#66c1d8ff', // Couleur du texte Diamond
    fontWeight: 'bold',
    fontSize: 16,
  },

  levelCardInfo: {
    fontSize: 12,
    textAlign: 'center',
  },
  lockedLevelCardInfo: {
    color: '#777',
  },
  levelCardDate: {
    fontSize: 10,
    color: '#666',
    marginTop: 5,
  },
  levelCardStatus: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4CAF50', // Couleur verte pour "débloqué"
  },
  lockedLevelCardStatus: {
    color: '#777', // Couleur grise pour "verrouillé"
  },
});

export default StyleMobile;