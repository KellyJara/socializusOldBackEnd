import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 30,
  },
  scrollView: { 
    backgroundColor: 'white',
  },
  socialContainer: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  socialWrapper: {
    flex: 1,
    height: 120,
    marginHorizontal: 10,
    backgroundColor: '#EEEEEE',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    elevation: 3,
  },
  social: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    paddingBottom: 15,
  },
  logo: {
    width: 135,
    height: 135,
  },
  containerTxt: {
    textTransform: 'uppercase',
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
    lineHeight: 24,
  },
  containerLikedBlocked: {
    textTransform: 'uppercase',
    fontSize: 13.5,
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
    lineHeight: 24,
  },
  SettingsIcon: {
    alignSelf: 'center',
    marginBottom: 5,
    width: 45,
    height: 45,
  },
   SponsorIcon:{
//
  },
  // Les styles 'optionRow', 'optionContent', 'iconContainer', 'arrowIcon', 'activeOption'
  // ne sont PAS inclus ici car ils sont spécifiques au mode Web et seront dans StylesWeb.js
  optionRow:{
    //
  },
  optionContent:{
    //
  },
  iconContainer:{
    //
  },
  arrowIcon:{
    //
  },
  activeOption:{
    //
  },
  mobileLayout: {
    flex: 1,
    flexDirection: 'column', // Assure que les éléments s'empilent verticalement
  },
  // Styles pour la nouvelle barre d'en-tête verte
  headerContainer: {
    width: '100%',
    height: 60, // Hauteur de la barre d'en-tête
    backgroundColor: '#59C09B', // Couleur verte de la barre
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Centre le titre par défaut
    paddingHorizontal: 15,
    elevation: 4, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1, // Permet au titre de prendre l'espace disponible
    textAlign: 'center', // Centre le texte
  },
  backButton: {
    position: 'absolute', // Positionne le bouton de retour par-dessus
    left: 15,
    padding: 5, // Zone de clic plus grande
  },
  backButtonText: {
    fontSize: 24, // Taille plus grande pour la flèche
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
  },
});

export default styles;
