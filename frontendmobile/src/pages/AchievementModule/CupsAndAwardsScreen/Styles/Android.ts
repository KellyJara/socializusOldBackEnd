// 🇫🇷 Styles Android pour l’écran CupsAndAwardsScreen (FrameFigma050)
// 🇬🇧 Android Styles for the CupsAndAwardsScreen (FrameFigma050)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal
  // 🇬🇧 Main container
  container: {
    flex: 1,
  },

  // 🇫🇷 Ligne contenant plusieurs éléments (cartes, images, etc.)
  // 🇬🇧 Row layout for multiple elements (cards, images, etc.)
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
    margin: 10,
  },

  // 🇫🇷 Texte général
  // 🇬🇧 General text
  text: {
    fontWeight: "bold",
    alignItems: "center",
    padding: 10,
  },

  // 🇫🇷 Carte contenant une récompense
  // 🇬🇧 Card containing an award
  card: {
    flex: 1,
    alignItems: "center",
    padding: 5,
  },

  // 🇫🇷 Image d’un trophée ou d’une coupe
  // 🇬🇧 Trophy or cup image
  img: {
    width: "100%",
    height: 80,
    justifyContent: 'center',
    alignItems: "center",
  },
levelProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 10,
    flexWrap: 'wrap', // Allow wrapping for smaller screens or more cards
  },
  // 🇫🇷 Contenu textuel de la carte
  // 🇬🇧 Card text content
  cardContent: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    padding: 10,
  },

  // 🇫🇷 Bouton d’action (ex: voir plus, réclamer)
  // 🇬🇧 Action button (e.g., see more, claim)
  button: {
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 15,
    marginTop: 10,
    padding: 15,
    backgroundColor: "black",
    width: "70%",
  },

  // 🇫🇷 Texte du bouton
  // 🇬🇧 Button text
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  // 🇫🇷 Texte à l’intérieur d’une carte
  // 🇬🇧 Text inside a card
  textCard: {
    justifyContent: "center",
    alignItems: "center",
    color: "black",
    fontWeight: "bold",
    fontSize: 12,
  },

  // 🇫🇷 Bouton positionné dans une carte
  // 🇬🇧 Button inside a card
  cardButton: {
    width: "100%",
    alignItems: "center",
  },

  // 🇫🇷 Séparateur vertical (blanc)
  // 🇬🇧 Vertical separator (white)
  separator: {
    width: 2,
    height: "100%",
    backgroundColor: "white",
    transform: "rotate(180deg)",
    marginLeft: 27,
  },

  // 🇫🇷 Conteneur central d’onglet de carte
  // 🇬🇧 Center tab card container
  CarTabCentre: {
    backgroundColor: "white",
    alignItems: "center",
    width: "100%",
  },

  // 🇫🇷 Style de chaque onglet de carte
  // 🇬🇧 Style for each card tab
  cardTab: {
    flexDirection: "row",
    backgroundColor: "#888",
    borderRadius: 15,
    alignItems: "center",
    margin: 5,
  },

  // 🇫🇷 Texte centré dans l’onglet
  // 🇬🇧 Centered text in the tab
  cardTextTab: {
    flex: 1,
    alignItems: "center",
    padding: 25,
    marginLeft: 29,
  },

  // 🇫🇷 Style général d’un tab de carte (layout horizontal)
  // 🇬🇧 General tab card layout (horizontal)
  cardTabStyle: {
    backgroundColor: "white",
    alignItems: "center",
    marginBottom: 0,
    flexDirection: "row",
  },

  // 🇫🇷 Séparateur horizontal gris
  // 🇬🇧 Grey horizontal separator
  separatorPlat: {
    width: "100%",
    height: 2,
    backgroundColor: "#888",
    marginTop: 0,
  },

  // 🇫🇷 Table d’affichage des récompenses
  // 🇬🇧 Rewards table display
  table: {
    borderColor: "#000",
    marginBottom: 10,
  },

  // 🇫🇷 Cellule de tableau
  // 🇬🇧 Table cell
  cell: {
    flex: 1,
    padding: 10,
    width: "50%",
  },

  // 🇫🇷 Texte centré blanc dans une cellule
  // 🇬🇧 Centered white text in a cell
  cellText: {
    textAlign: "center",
    color: "white",
  },

  // 🇫🇷 Texte centré noir (petite taille)
  // 🇬🇧 Centered black text (small size)
  cellTextCentre: {
    textAlign: "center",
    color: "black",
    fontSize: 11,
  },

  // 🇫🇷 Ligne de tableau pour les onglets
  // 🇬🇧 Table row for tabs
  rowTab: {
    flexDirection: "row",
    backgroundColor: "#888",
    borderRadius: 10,
    paddingLeft: 27,
  },

  // 🇫🇷 Séparateur noir vertical
  // 🇬🇧 Vertical black separator
  SeparatorNoir: {
    width: 2,
    height: "100%",
    backgroundColor: "#888",
    marginLeft: 51,
  },

  // 🇫🇷 Texte centré dans une ligne
  // 🇬🇧 Centered text inside a row
  rowText: {
    alignItems: "center",
    fontSize: 10,
    padding: 10,
  },
});

export default styles;
