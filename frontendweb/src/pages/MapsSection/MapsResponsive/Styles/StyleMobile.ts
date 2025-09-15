import { StyleSheet } from 'react-native';

const drawerWidth = 300;
const scrrensRightWidth = 450;

export const desktopStylesMobile = StyleSheet.create({
  containerDesktop: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f5f7fa',
  },

  drawerContainer: {
    width: drawerWidth,
    backgroundColor: '#f0f0f0',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },

  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },

  rightContentContainer: {
    width: scrrensRightWidth,
    flexDirection: 'column',
    backgroundColor: '#fafafa',
  },

  screenContainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },


  loader: {
    marginTop: 30,
  },

  noActivitiesText: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
  },

  scrollContent: {
    paddingBottom: 20,
  },

  activityCard: {
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },

  activityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },

  activityDate: {
    fontSize: 14,
    color: '#666',
  },

  tabContainer: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#2e7d32', 
    marginBottom: 16,
  },

  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: 'white',
    borderRightWidth: 2,
    borderRightColor: '#2e7d32', 
  },

  activeTab: {
    backgroundColor: '#66bb6a', 
  },

  tabText: {
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: '500',
  },

  activeTabText: {
    color: 'white',
    fontWeight: 'bold',
  },

  // Pour le dernier tab : supprimer la barre de droite
  lastTab: {
    borderRightWidth: 0,
  },
   tabBar: {
    flexDirection: "row",
    backgroundColor: "#59C09B",
    marginTop: 20,
    borderRadius: 10,
    marginLeft: 10,
    marginRight: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#59C09B",
  },

  tabBarButtonContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },

  buttonSelected: {
    backgroundColor: "#59C09B",
  },

  buttonUnselected: {
    backgroundColor: "white",
  },

  activeLabel: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },

  inactiveLabel: {
    color: "#59C09B",
    fontSize: 12,
    fontWeight: "bold",
  },

  separator: {
    width: 1,
    height: "100%",
    backgroundColor: "#59C09B",
  },

  colorBackroundWhite: {
    backgroundColor: 'white',
    height: '100%',
  },
    DisplayDate:{
    marginTop:'2%',
    marginLeft:'2%',
    backgroundColor:'#ECEBEB',
    height:'10%',
    width:'15%',
    textAlign :'center',
    borderRadius: 10,
    fontFamily :'Poppins, sans-serif',
    fontWeight: 'bold'
    }, 
    navbar: {
    height: 50,
    backgroundColor: '#808080', 
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 15,
    marginLeft: -2,
    marginTop: 50,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
});

export const stylesMobile = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  mobileContent: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
});
