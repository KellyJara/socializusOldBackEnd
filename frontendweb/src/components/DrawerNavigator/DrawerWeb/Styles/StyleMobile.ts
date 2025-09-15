import { StyleSheet} from 'react-native';

/*interface StyleProps {
    overlay: ViewStyle;
    background: ViewStyle;
    drawerContainer: ViewStyle;
    drawerHeader: ViewStyle;
    iconContainer: ViewStyle;
    drawerItem: ViewStyle;
    drawerItemText: ViewStyle;
    closeButton: ViewStyle;
    closeButtonText: TextStyle;
    profileImage: ImageStyle;
    userInfosContainer: ViewStyle;
    trophyContainer: ViewStyle;
    userNameContainer: ViewStyle;
    userNameMale: TextStyle;
    userNameFemale: TextStyle;
    userOnlineContainer: ViewStyle;
    logoutBtn: ViewStyle;
    textPoint: TextStyle;

}*/

export default StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 1000,
  },
  background: {
    position: 'absolute',
    top: 0,
    right:0,
    left:0,
    bottom:0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Couleur de fond semi-transparente
  },
  drawerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '70%',
    maxHeight: '100%',
    backgroundColor: '#fff',
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    zIndex: 1001,
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    padding: 3,
    backgroundColor: '#59C09B',
    height: '20%',
  },
  iconContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: '10%',
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    width: '100%',
    marginTop: 5,
    padding: 3,
  },
  drawerItemText: {
    fontWeight: 'bold',
    flex: 1,
    marginLeft: 20,
    fontSize: 20,
  },
  closeButton: {
    borderRadius: 60,
  },
  closeButtonText: {
    color: 'black',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 22,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 32,
  },
  userInfosContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Alignement des éléments à l'extrémité
    flex: 1, // Utiliser tout l'espace disponible
    paddingLeft: 3, // Ajout de marge à gauche pour l'espacement
  },
  trophyContainer: {
    //flex: 1,
    flexDirection: 'column',
    alignItems: 'center', // Alignement au milieu
    justifyContent: 'center',
    paddingRight: 8, // Ajout de marge à droite pour l'espacement
  },
  userNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width:70,
    overflow:'hidden',
  },
  userNameMale: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'blue',
  },
  userNameFemale: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#ff13cb',
  },
  userOnlineContainer: {
    flexDirection: 'column',
    fontSize: 15,
    fontWeight: 'bold',
  },
  logoutBtn: {
    marginLeft: 10,
    padding: 10,
    marginBottom: '-30%',
    backgroundColor: '#8A8A8A',
    borderRadius: 15,
  },
  textPoint: {
    fontSize: 13,
    fontWeight: 'bold',
    color: 'black',
  },
  separator: {
    marginTop:'3.5%',
    height:1,
    backgroundColor: 'grey',
    width:'100%',
    alignSelf:'center',
  },
  drawerItemActive: {
    backgroundColor: '#59C09B',
    width: '100%',
  },

});
