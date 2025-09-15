import { StyleSheet } from "react-native";

export default StyleSheet.create({

container: {
  flex: 1,
  backgroundColor: 'white',
},

logo: {
  alignItems: "center",
  marginTop: '2%',
},
rowContainer: {
  flexDirection: 'row',
  width: '100%',
  height: '100%',
},
drawerContainer: {
  width: '20%',
  backgroundColor: '#f0f0f0',
  borderRightWidth: 1,
  borderRightColor: '#ddd',
},
contentContainer: {
  backgroundColor: '#fff',
  borderRightWidth: 1,
  borderRightColor: '#ddd',
},
rightContentContainer: {
  width: '80%', // ou flex: 1
  //flexDirection: 'column',
  //padding: 5,
  backgroundColor: '#fff',
},
titleContainer: {
  alignItems: 'center',
  marginTop: '2%',
  marginLeft:'2%',
  marginRight:'2%',
},

title:{
  fontSize: 22,
  textAlign: 'center',
  fontWeight: "bold",
},
inviteCodeBackground: {
    backgroundColor: '#EAEAEA', // Un gris clair pour le fond
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginVertical: 20,
    width: '60%', // Pour l'agrandir
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    justifyContent:'center',
      marginLeft:'19%',
  },
ButtonContainerRound: {
    flexDirection: 'row',
    justifyContent: 'space-around', // Espacer les icônes
    alignItems: 'center',
    width: '70%',
    paddingHorizontal: 8,
    marginTop: 30,
    marginLeft:'12%',
  },
  shareRoundButton: {
    borderColor:'black',
    borderWidth:0.8,
    backgroundColor: '#fff', // Fond blanc pour les icônes
    borderRadius: 35, // Rendre le bouton rond
    width: 70, // Ajustez la taille selon vos besoins
    height: 70, // Assurez-vous qu'il est carré pour que le borderRadius soit un cercle parfait
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
inviteCodeContainer: {
  //height: 50,
  padding: 10,
  marginTop:'1%',
  marginBottom:20,
},

inviteTxt: {
  fontSize: 22,
  textAlign: 'center',
},

inviteCode:{
  marginTop: '3%',
  color:'#59C09B',
  fontSize: 28,
  fontWeight: "bold",
  textAlign: 'center',
},

shareWayText: {
  marginTop: '1%',
  fontSize: 20,
  fontWeight: 'bold',
  textAlign: 'center',
  color: 'orange',
},
    ShareContainer:{
      //backgroundColor: '#F8F8F8',
      height:'100%',
      marginTop: '1%',
    },

  ButtonContainer:{
      marginTop:'1%',
      alignItems: 'center',
  },

  shareButton: {
  borderColor: '#434343',
  borderWidth: 1,
  padding: 20,
  marginTop:'1%',
  borderRadius: 8,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent:'space-between',
  backgroundColor: '#fff',
  width:'75%',
  height:'10%',
},
shareText: {
  fontSize: 18,
  color: '#000',
},
IconPhone:{
    //marginBottom: -20,
    //marginRight: -30,
},
IconOther:{
    //marginTop: -30,
    //marginBottom: -20,
    //marginRight: -30,
},
});
