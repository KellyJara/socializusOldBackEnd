// 🇫🇷 Styles Ios pour l’écran CupsAndAwardsScreen (FrameFigma050)
// 🇬🇧 Ios Styles for the CupsAndAwardsScreen (FrameFigma050)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal
  // 🇬🇧 Main container
  container: {
    flex: 1,
  },

  // 🇫🇷 Ligne contenant plusieurs cartes ou éléments
  // 🇬🇧 Row layout for cards or elements
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
    margin: 10,
  },

  // 🇫🇷 Texte générique avec padding
  // 🇬🇧 Generic bold text with padding
  text: {
    fontWeight: "bold",
    alignItems: "center",
    padding: 10,
  },
  levelProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 10,
    flexWrap: 'wrap', // Allow wrapping for smaller screens or more cards
  },

  // 🇫🇷 Carte représentant un trophée ou une récompense
  // 🇬🇧 Card representing a trophy or reward
  card: {
    flex: 1,
    alignItems: "center",
    padding: 5,
  },

  // 🇫🇷 Image dans une carte (s'adapte à la taille de son parent)
  // 🇬🇧 Image inside a card (fills parent size)
  img: {
    width: "100%",
    height: "100%",
    justifyContent: 'center',
    alignItems: "center",
  },

  // 🇫🇷 Contenu d'une carte (ex : texte ou bouton)
  // 🇬🇧 Card content (e.g., text or button)
  cardContent: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    padding: 10,
  },

  // 🇫🇷 Bouton d’action dans une carte
  // 🇬🇧 Action button inside a card
  button: {
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 15,
    marginTop: 10,
    padding: 15,
    backgroundColor: "black",
    width: "70%",
  },

  // 🇫🇷 Texte blanc centré dans le bouton
  // 🇬🇧 White centered text inside the button
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  // 🇫🇷 Texte principal dans une carte
  // 🇬🇧 Main text inside a card
  textCard: {
    justifyContent: "center",
    alignItems: "center",
    color: "black",
    fontWeight: "bold",
    fontSize: 12,
  },

  // 🇫🇷 Conteneur pour un bouton dans une carte
  // 🇬🇧 Container for a card button
  cardButton: {
    width: "100%",
    alignItems: "center",
  },

  // 🇫🇷 Séparateur vertical blanc
  // 🇬🇧 White vertical separator
  separator: {
    width: 2,
    height: "100%",
    backgroundColor: "white",
    transform: "rotate(180deg)",
    marginLeft: 27,
  },

  // 🇫🇷 Conteneur central des tabs
  // 🇬🇧 Central tab container
  CarTabCentre: {
    backgroundColor: "white",
    alignItems: "center",
    width: "100%",
  },

  // 🇫🇷 Style d’un tab avec fond gris
  // 🇬🇧 Tab style with grey background
  cardTab: {
    flexDirection: "row",
    backgroundColor: "#888",
    borderRadius: 15,
    alignItems: "center",
    margin: 5,
  },

  // 🇫🇷 Texte centré dans un tab
  // 🇬🇧 Centered text in a tab
  cardTextTab: {
    flex: 1,
    alignItems: "center",
    padding: 25,
    marginLeft: 29,
  },

  // 🇫🇷 Conteneur de tab avec fond blanc
  // 🇬🇧 Tab container with white background
  cardTabStyle: {
    backgroundColor: "white",
    alignItems: "center",
    marginBottom: 0,
    flexDirection: "row",
  },

  // 🇫🇷 Séparateur horizontal gris
  // 🇬🇧 Horizontal grey separator
  separatorPlat: {
    width: "100%",
    height: 2,
    backgroundColor: "#888",
    marginTop: 0,
  },

  // 🇫🇷 Tableau (bordures, marges)
  // 🇬🇧 Table (borders, spacing)
  table: {
    borderColor: "#000",
    marginBottom: 10,
  },

  // 🇫🇷 Cellule dans un tableau
  // 🇬🇧 Table cell
  cell: {
    flex: 1,
    padding: 10,
    width: "50%",
  },

  // 🇫🇷 Texte blanc centré dans une cellule
  // 🇬🇧 White centered text in a cell
  cellText: {
    textAlign: "center",
    color: "white",
  },

  // 🇫🇷 Texte noir centré avec petite taille
  // 🇬🇧 Small centered black text
  cellTextCentre: {
    textAlign: "center",
    color: "black",
    fontSize: 11,
  },

  // 🇫🇷 Ligne de tableau stylée pour les tabs
  // 🇬🇧 Styled table row for tabs
  rowTab: {
    flexDirection: "row",
    backgroundColor: "#888",
    borderRadius: 10,
    paddingLeft: 27,
  },

  // 🇫🇷 Séparateur noir vertical (rotation incluse)
  // 🇬🇧 Vertical black separator (with rotation)
  SeparatorNoir: {
    width: 2,
    height: "100%",
    backgroundColor: "#888",
    transform: "rotate(180deg)",
    marginLeft: 51,
  },

  // 🇫🇷 Texte dans une ligne (petite taille)
  // 🇬🇧 Text in a row (small font size)
  rowText: {
    alignItems: "center",
    fontSize: 10,
    padding: 10,
  },
});

export default styles;
