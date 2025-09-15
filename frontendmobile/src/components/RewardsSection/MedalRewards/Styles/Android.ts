import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
// Styles pour le conteneur principal (si non déjà défini)
container: {
  alignItems: 'center', 
  justifyContent: 'center', 
  position: 'relative', 
},
leftArrow: {
        position: 'absolute',
        left: -80, // Positionne la flèche à gauche
        padding: 10,
    },
    rightArrow: {
        position: 'absolute',
        right: -80, // Positionne la flèche à droite
        padding: 10,
    },

// Styles pour les étoiles et bases additionnelles (manuellement passées)
higherLevelStarPosition: {
  position: 'absolute',
  top: -30, // Ajustez la position verticale
  left: '50%',
  transform: [{ translateX: -30 }], // Ajustez pour centrer l'étoile au-dessus de la principale
  zIndex: 3, // Assure qu'elle est au-dessus de la médaille principale
},
lowerLevelStarPosition: {
  position: 'absolute',
  bottom: -10, // Ajustez la position verticale
  left: '50%',
  transform: [{ translateX: -30 }], // Ajustez pour centrer l'étoile en dessous
  zIndex: 3,
},
higherLevelBasePosition: {
  position: 'absolute',
  top: 0, // Ajustez la position verticale
  left: '50%',
  transform: [{ translateX: -20 }], // Ajustez pour centrer la base au-dessus
  zIndex: 1, // En dessous de la médaille, au-dessus de la base principale
},
lowerLevelBasePosition: {
  position: 'absolute',
  bottom: 0, // Ajustez la position verticale
  left: '50%',
  transform: [{ translateX: -20 }], // Ajustez pour centrer la base en dessous
  zIndex: 1,
},

// NOUVEAUX STYLES pour les niveaux adjacents (calculés)
adjacentLeftStarPosition: {
  position: 'absolute',
  top: '60%', // Aligne verticalement avec le centre de la médaille principale
  left: -80, // Ajustez la distance par rapport au bord gauche
  transform: [{ translateY: -25 }], // Ajustez pour centrer verticalement (moitié de la hauteur de l'étoile réduite)
  zIndex: 2, // Légèrement au-dessus du conteneur principal
},
adjacentRightStarPosition: {
  position: 'absolute',
  top: '60%',
  right: -80, // Ajustez la distance par rapport au bord droit
  transform: [{ translateY: -25 }],
  zIndex: 2,
},
adjacentLeftBasePosition: {
  position: 'absolute',
  bottom: 0, // Aligne avec le bas de la base principale
  left: -50, // Ajustez la distance
  transform: [{ translateX: -10 }], // Ajustez pour positionner
  zIndex: 1,
},
adjacentRightBasePosition: {
  position: 'absolute',
  bottom: 0,
  right: -50, // Ajustez la distance
  transform: [{ translateX: 10 }], // Ajustez pour positionner
  zIndex: 1,
},
});


export default styles ;