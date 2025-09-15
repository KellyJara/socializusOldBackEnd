// StyleDesktop.ts
import {StyleSheet} from "react-native";

const StyleDesktop = StyleSheet.create({
  levelCard: {
    width: '22%',
    height:180,
    //aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1, // Bordure par défaut pour les cartes
    borderColor: '#ddd', // Couleur de bordure par défaut
    //padding: 1, // Le padding peut affecter l'aspect ratio
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginRight: '1%',
    marginBottom:9,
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
    marginTop: 3,
    //opacity: 0.6,
    backgroundColor:'#494646ff',
    // Vous pouvez définir ici une bordure spécifique pour les cartes verrouillées
    // Si non défini ici, elles prendront la bordure par défaut de levelCard.
    borderColor: '#494646ff', // Exemple de couleur de bordure pour les cartes verrouillées
    borderWidth: 1.5, // Exemple d'épaisseur pour les cartes verrouillées
  },
  levelCardTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    // La couleur par défaut du titre si non débloqué ou non spécifique sera le noir standard
  },
  lockedLevelCardTitle: {
    fontSize: 18,
    //color: '#777', // Couleur du titre si verrouillé
  },
  levelCardImage: {
    width:80, // Garde l'image flexible
    height:80, // Garde l'image flexible
    resizeMode: 'contain',
  },
  levelCardGold: {
    fontWeight: 'bold',
    color:'#d3be48ff', // Couleur du texte Gold
    fontSize: 18,
  },
  levelCardRuby: {
    fontWeight: 'bold',
    color:'#a03f3fff', // Couleur du texte Ruby
    fontSize: 18,
  },
  levelCardEmerald: {
    color:'#2fd461ff', // Couleur du texte Emerald
    fontWeight: 'bold',
    fontSize: 18,
  },
  levelCardDiamond: {
    color:'#66c1d8ff', // Couleur du texte Diamond
    fontWeight: 'bold',
    fontSize: 18,
  },

  levelCardInfo: {
    fontSize: 14,
    fontWeight:'bold',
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

export default StyleDesktop;