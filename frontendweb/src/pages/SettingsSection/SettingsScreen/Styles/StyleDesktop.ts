import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollView: {
    backgroundColor: 'white',
  },
  socialContainer: {
    //borderRadius: 15,
    padding: 10,
    backgroundColor: '#EEEEEE', 
  },
  logoContainer: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    paddingBottom: 10,
    paddingTop:10,
  },
  logo: {
    width: 135,
    height: 135,
  },
  // 'row', 'socialWrapper', 'social' sont des styles qui étaient dans votre version web originale,
  // mais qui sont principalement utilisés pour le mode mobile (deux colonnes) dans SettingsScreen/Code.js.
  // Je les garde ici pour la complétude si d'autres parties du code web les utilisent,
  // mais ils ne sont pas activement utilisés par le rendu 'optionRow' pour le web.
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  socialWrapper: {
    flex:1,
    height: 139,
    backgroundColor: '#EEEEEE',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:10,
    marginHorizontal:30,
  },
  social: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  SettingsIcon: {
    alignSelf: 'center',
    marginBottom: 5,
    width: 45,
    height: 45,
  },
  SponsorIcon:{
    marginTop: -20,
    width: 80,
    height: 80,
    marginBottom: -12,
    marginLeft: -19,
  },
  containerTxt: {
    textTransform: 'uppercase',
    //fontFamily: 'Poppins', // Commenté car Poppins pourrait ne pas être disponible sur toutes les plateformes web sans configuration spécifique
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Styles spécifiques au rendu Web (une colonne avec flèche droite)
  optionRow: {
    width: '100%',
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#BDBDBD',
    backgroundColor: '#EEEEEE',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EEEEEE',
  },
  iconContainer: {
    marginRight: 15,
  },
  arrowIcon: {
    width: 24,
    height: 24,
    tintColor: '#999999',
  },
  activeOption: { // Style pour l'option active (si vous le réactivez dans SettingsScreen/Code.js)
    backgroundColor: '#59C09B',
    width: '100%',
  },
});

export default styles;
