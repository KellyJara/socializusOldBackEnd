import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
    width: '100%',         // prend toute la largeur du parent
    maxWidth: 600,         // limite pour grands écrans (web)
    alignSelf: 'center',   // recentre si le parent est plus large
    padding: 10,
    backgroundColor: '#f2f2f2',
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    width: "90%",
    marginVertical: 12,
    height: 6,
  },
  progressStep: {
    flex: 1,
    marginHorizontal: 2,
    borderRadius: 3,
  },
  progressStepActive: {
    backgroundColor: "#59C09B", // jaune (étape actuelle ou complétée)
  },
  progressStepInactive: {
    backgroundColor: "#E0E0E0", // gris (étape à venir)
  },
});
