import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
  flexGrow: 1,          // Important pour ScrollView contentContainerStyle
  minHeight: '100%',    // Assure que le contenu prend au moins toute la hauteur visible
  paddingBottom: 40,
  backgroundColor: '#fff',
},
  titleContainer: {
    width: '80%',
    alignSelf: 'center',
    alignItems: 'center',
    paddingTop: 30,
  },
  titleText: {
    fontWeight: 'bold',
    fontSize: 20,
    textAlign: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingTop: 40,
  },
  switchText: {
    fontWeight: '600',
    fontSize: 20,
  },
  participantHeader: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },
  participantName: {
  fontSize: 16,
  fontWeight: '600',
  marginLeft: 20, // espace entre l'image et le nom
  flex: 1,        // permet au nom de prendre la place disponible
  },
  noParticipants: {
    fontStyle: 'italic',
    fontSize: 16,
    alignSelf : 'center'
  },
  iconMute: {
    alignSelf: 'center',
    marginTop: 20,
  },
  participantRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between', // pour aligner image+nom à gauche et switch à droite
  marginVertical: 8,
  paddingHorizontal: 16,
},

profileImage: {
  width: 50,
  height: 50,
  borderRadius: 50,
  //marginRight: 12,
  backgroundColor: '#fff',
  marginLeft : 20,
  marginRight : 20
},

defaultImage: {
  width: 50,
  height: 50,
  borderRadius: 50,
  backgroundColor: '#fff',
  //marginRight: 12,
},
participantSeparator: {
  height: 1,
  backgroundColor: '#d4d2d2',
  marginHorizontal: 16,
  marginTop: 8,
},
titleTextOpinion:{
  fontWeight: 'bold',
    fontSize: 22,
    textAlign: 'center',
    color : '#59C09B',
    marginTop : 30
}, 
activityImageCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc', 
    marginTop : 30
  },
  activityImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  titleActivity: {
  // style du conteneur, ex :
  alignItems: 'center',
  marginVertical: 10,
},
titleQuestionSection:{
  alignItems: 'center',
  marginVertical: 10,
}, 
titleQuestion:{
  fontSize : 18,
  fontWeight : 500
}, 
input: {
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 10,
  paddingVertical: 10,
  paddingHorizontal: 12,
  minHeight: 120, // 👈 hauteur plus grande
},




});