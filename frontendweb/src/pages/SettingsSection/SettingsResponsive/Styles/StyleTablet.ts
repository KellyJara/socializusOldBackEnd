import { StyleSheet } from 'react-native';
const StyleTablet= StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9', // Fond général pour mobile (pour SettingsResponsive's main container)
  },
  mobileLayout: {
    flex: 1,
    flexDirection: 'column', // Assure que les éléments s'empilent verticalement
  },
  headerContainer: {
    width: '100%',
    height: 60, 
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
  drawerIcon: {
    position: 'absolute',
    left: 15,
    padding: 12.5,
    // Add specific sizing for your menu icon if needed
    width: 50, 
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1, // Permet au titre de prendre l'espace disponible
    textAlign: 'center', // Centre le texte
  },
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '30%', // This determines how wide your drawer will be on tablet
    backgroundColor: 'white', // Background of the drawer itself
    //zIndex: 100, // Make sure it's above other content
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  backButton: {
    position: 'absolute', // Positionne le bouton de retour par-dessus
    width: 60,
    height: 'auto',
    left: 15,
    padding: 20, // Zone de clic plus grande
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
      webView: {
      flex: 1, // Make the WebView fill the available space
    },
     containerDesktop: {
    flex: 1,
    flexDirection: 'row',
  },
  drawerContainer: {
    width: 300,
    backgroundColor: '#f0f0f0',
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'column', // <== Ajout

  },
   rightContentContainer: {
    width: '70%',
    flexDirection: 'column',


  },
  screenContainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginBottom: 10,

    elevation: 3,
  },
  topBarContainer: {
    height: 60,
    backgroundColor: 'orange',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  rightSideContainer: {
    flex: 1,
    flexDirection: 'column',
  },
    headerTitleContainer: {
    backgroundColor: '#59C09B',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  screensRow: {
    flex: 1,
    flexDirection: 'row',
  },
});

export default StyleTablet;
