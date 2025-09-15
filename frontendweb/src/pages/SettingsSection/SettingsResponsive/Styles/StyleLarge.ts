import { StyleSheet } from 'react-native';

export const StyleDesktop = StyleSheet.create({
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
drawerIcon: {
    position: 'absolute',
    left: 15,
    padding: 10,
    // Add specific sizing for your menu icon if needed
    width: 40, // Example size
    height: 40, // Example size
  },
  headerTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
drawerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '70%', // This determines how wide your drawer will be on tablet
    backgroundColor: 'white', // Background of the drawer itself
    zIndex: 100, // Make sure it's above other content
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  screensRow: {
    flex: 1,
    flexDirection: 'row',
  },
    webView: {
    flex: 1, // Make the WebView fill the available space
  },
  backButton: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF', // Standard blue for links/buttons
  },
    selectedPageContent:{
        //
    },
    fullScreenContent:{
        //
    },
});
export default StyleDesktop;
