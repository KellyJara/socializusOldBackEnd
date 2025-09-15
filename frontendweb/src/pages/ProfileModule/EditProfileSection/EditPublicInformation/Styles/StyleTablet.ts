// Styles/Tablet.ts (for EditProfileStep3Screen)
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 30, // Plus de padding horizontal pour tablette
  },
  scrollViewContainer: {
    flexGrow: 1, // Utilise flexGrow pour que le contenu puisse s'étendre
    paddingTop: 20, // Plus de padding en haut
    paddingBottom: 20, // Plus de padding en bas
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
    width: '100%',
    // Garde ces propriétés si elles sont gérées par un conteneur parent ou si elles sont nécessaires
    // alignItems: 'center',
    // justifyContent: 'center',
    // height: 60, // Hauteur légèrement augmentée
    // marginBottom: 15,
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    // fontSize: 20, // Taille de police plus grande
  },
  firstSection: {
    width: '100%',
    flexDirection: 'column', // Garde la colonne pour empiler
  },
  description: {
    flexDirection: 'column',
    width: '100%',
    marginBottom: 30, // Plus d'espace
  },
  langue: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    width: '100%',
  },
  sectionTitle: {
    fontSize: 20, // Plus grande
    fontWeight: 'bold',
    marginBottom: 15, // Plus de marge
    textAlign: 'center',
  },
  sectionTitle2: {
    fontSize: 20, // Plus grande
    fontWeight: 'bold',
    marginBottom: 15, // Plus de marge
    textAlign: 'center',
    marginTop: 25, // Plus de marge
  },
  sectionTitle4: {
    fontSize: 20, // Plus grande
    fontWeight: 'bold',
    marginBottom: 15, // Plus de marge
    textAlign: 'center',
  },
  inputMoreOnYou: {
    width: '100%',
    justifyContent: 'center',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 12, // Rayon légèrement plus grand
    paddingLeft: 15, // Plus de padding
    paddingTop: 15, // Plus de padding
    paddingBottom: 15, // Plus de padding
    color: 'grey',
    minHeight: 120, // Hauteur min plus grande
    textAlignVertical: 'top',
    fontSize: 16, // Taille de texte plus grande
  },
  topicTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30, // Plus de marge
    marginBottom: 15, // Plus de marge
  },
  sectionTitle3: {
    fontSize: 22, // Plus grande
    fontWeight: 'bold',
    marginBottom: 15, // Plus de marge
  },
  activitiesContainer: {
    width: '100%',
    marginBottom: '15%', // Moins de marge que mobile, mais en laisse
    marginLeft: 0,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
    color: 'black',
  },
  activityCard: {
    width: '28%', // 3 cartes par ligne sur tablette
    marginVertical: 10, // Marge verticale augmentée
    marginHorizontal: '2%', // Marge horizontale pour espacement
    borderRadius: 12, // Rayon plus grand
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 3}, // Ombre plus prononcée
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    paddingVertical: 12, // Padding vertical plus grand
  },
  activityTitle: {
    marginBottom: 5,
    fontSize: 13, // Taille de police plus grande
    paddingTop: 5,
    textAlign: 'center',
  },
  flagsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 30, // Plus de marge
    justifyContent: 'center',
  },
  flagWrapper: {
    width: '15%', // 5-6 drapeaux par ligne sur tablette
    marginVertical: 8, // Marge verticale augmentée
    marginHorizontal: '1.5%', // Marge horizontale pour espacement
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8, // Rayon plus grand
    borderWidth: 1,
    borderColor: '#59C09B',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 3}, // Ombre plus prononcée
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    paddingVertical: 8, // Padding vertical plus grand
  },
  flagWrapperSelected: {
    backgroundColor: '#59C09B',
  },
  persoContainer: {
    flexDirection: 'column-reverse',
    justifyContent: 'flex-start',
    width: '100%',
    height: 'auto',
    marginBottom: 30, // Plus de marge
  },
  sectionGroup: {
    flexDirection: 'column',
    marginTop: 25, // Plus de marge
    width: '100%',
    alignItems: 'center',
  },
  sectionPerso: {
    fontSize: 20, // Plus grande
    fontWeight: 'bold',
    marginBottom: 15, // Plus de marge
    textAlign: 'center',
  },
  buttonGroup: {
    flexDirection: 'row', // Passe en rangée pour 2 ou 3 boutons sur tablette
    justifyContent: 'center',
    width: '100%',
    flexWrap: 'wrap', // Permet le retour à la ligne si trop de boutons
    alignItems: 'center',
  },
  buttonGroup2: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'white',
    paddingHorizontal: 20, // Plus de padding
    justifyContent: 'center',
    marginHorizontal: 10, // Marge horizontale pour espacement
    marginTop: 10, // Marge supérieure
    borderRadius: 12, // Rayon plus grand
    borderWidth: 1,
    borderColor: '#59C09B',
    width: '45%', // Deux boutons par ligne
    height: 50, // Hauteur fixe plus grande
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  button2: {
    marginHorizontal: 8, // Marge horizontale
    marginTop: 10,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#59C09B',
    width: '45%', // Deux boutons par ligne
    height: 50,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    justifyContent: 'center',
  },
  buttonSelected: {
    backgroundColor: '#59C09B',
  },
  buttonText: {
    fontSize: 16, // Taille de police plus grande
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'black',
  },
  buttonTextSelected: {
    color: 'white',
  },
  studyContainer: {},
});
