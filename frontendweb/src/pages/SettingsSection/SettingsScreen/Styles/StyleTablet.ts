import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 40, // Un peu plus de padding pour la tablette
  },
  scrollView: {
    backgroundColor: 'white',
  },
  socialContainer: {
    padding: 30, // Plus de padding sur tablette
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20, // Plus d'espacement entre les lignes
  },
  socialWrapper: {
    flex: 1,
    height: 100, // Légèrement plus petit que le mobile (120 -> 100)
    marginHorizontal: 15, // Plus d'espace horizontal
    backgroundColor: '#EEEEEE',
    borderRadius: 12, // Rayon de bordure légèrement plus grand
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15, // Plus de padding interne
    elevation: 4, // Légèrement plus d'élévation
  },
  social: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 130, // Réduit la taille du conteneur de logo
    height: 130,
    alignSelf: 'center',
    paddingBottom: 30, // Moins de padding en bas
  },
  logo: {
    width: 90, // Réduit la taille du logo lui-même
    height: 90,
  },
  containerTxt: {
    textTransform: 'uppercase',
    fontSize: 14, // Taille de police légèrement plus petite pour les titres d'icônes
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
    lineHeight: 20, // Ajuste le line height
  },
  containerLikedBlocked: {
    textTransform: 'uppercase',
    fontSize: 13, // Taille de police légèrement plus petite
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
    lineHeight: 20,
  },
  SettingsIcon: {
    alignSelf: 'center',
    marginBottom: 5,
    width: 45, // **Taille de l'icône réduite pour la tablette (60 -> 45)**
    height: 45, // **Taille de l'icône réduite pour la tablette (60 -> 45)**
  },
     SponsorIcon:{
//
  },
  // Les styles 'optionRow', 'optionContent', 'iconContainer', 'arrowIcon', 'activeOption'
  // ne sont PAS inclus ici car ils sont spécifiques au mode Web et seront dans StylesWeb.js
  optionRow: {
    //
  },
  optionContent: {
    //
  },
  iconContainer: {
    //
  },
  arrowIcon: {
    //
  },
  activeOption: {
    //
  },
  mobileLayout: { // Renommé 'tabletLayout' serait plus clair si utilisé uniquement pour tablette
    flex: 1,
    flexDirection: 'column',
  },
  // Styles pour la nouvelle barre d'en-tête verte
  headerContainer: {
    width: '100%',
    height: 70, // Hauteur de la barre d'en-tête légèrement plus grande
    backgroundColor: '#59C09B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20, // Plus de padding horizontal
    elevation: 6, // Plus d'élévation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 }, // Ombre plus prononcée
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  headerTitle: {
    fontSize: 24, // Taille de police du titre plus grande
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 20, // Plus éloigné du bord
    padding: 8, // Zone de clic plus grande
  },
  backButtonText: {
    fontSize: 28, // Taille de la flèche plus grande
    color: 'white',
    fontWeight: 'bold',
  },
  // Nouveaux styles pour les conteneurs de contenu sous l'en-tête
  fullScreenContent: {
    flex: 1,
    flexDirection: 'column',
  },
  selectedPageContent: {
    flex: 1,
    // Le padding sera géré par les pages individuelles ou par un wrapper interne si nécessaire
  },
  settingsMenuContent: {
    flex: 1,
    // Le padding sera géré par SettingsScreen/Code.js en mode mobile
    paddingHorizontal: 20, // Ajout d'un padding horizontal pour le contenu principal sur tablette
  },
});

export default styles;