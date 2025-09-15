import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  logo: {
    alignItems: 'center',
    marginTop: '4%',
  },

  titleContainer: {
    alignItems: 'center',
    marginTop: '3%',
    marginLeft: '2%',
    marginRight: '2%',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },

  title: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  inviteCodeContainer: {
    padding: 10,
    marginTop: '2%',
    marginBottom: '2%',
  },

  inviteTxt: {
    fontSize: 22,
    textAlign: 'center',
  },

  inviteCode: {
    marginTop: '2%',
    color: '#59C09B',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  shareWayText: {
    marginTop: '5%',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'orange',
  },

  ShareContainer: {
    //backgroundColor: '#F8F8F8',
    height: '100%',
    marginTop: '2%',
  },

  ButtonContainer: {
    marginTop: '5%',
    alignItems: 'center',
  },
  inviteCodeBackground: {
    backgroundColor: '#EAEAEA', // Un gris clair pour le fond
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginVertical: 20,
    width: '80%', // Pour l'agrandir
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    marginLeft: '9%',
  },
  ButtonContainerRound: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'center', // Espacer les icônes
    alignItems: 'center',
    width: '60%',
    paddingHorizontal: 20,
    marginTop: 5,
    marginLeft: '2%',
  },
  shareRoundButton: {
    borderColor: 'black',
    borderWidth: 0.8,
    backgroundColor: '#fff', // Fond blanc pour les icônes
    borderRadius: 35, // Rendre le bouton rond
    width: 70, // Ajustez la taille selon vos besoins
    height: 70, // Assurez-vous qu'il est carré pour que le borderRadius soit un cercle parfait
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  shareButton: {
    borderColor: '#434343',
    borderWidth: 1,
    padding: 20,
    marginTop: '3%',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    width: '75%',
    height: '10%',
  },
  shareText: {
    fontSize: 18,
    color: '#000',
  },
  IconPhone: {
    marginBottom: -20,
  },
  IconOther: {
    marginTop: -30,
  },
  IconButton: {},
});
