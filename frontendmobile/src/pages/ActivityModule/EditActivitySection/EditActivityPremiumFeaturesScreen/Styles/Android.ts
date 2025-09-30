import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    marginVertical: 15,
    gap: 30,
    paddingHorizontal: 16, // Ajout de marges latérales
  },
  issueButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 5
  },
  issueButton: {
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    width: 180,
    height: 60,
    borderColor: '#59C09B',
  },
  btnsRowContainer: {
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: '5%',
  },
  repeatItem: {
    borderWidth: 1,
    width: '33%',
    overflow: 'hidden',
    padding: 7,
    height: 37,
    justifyContent: 'center',
    alignItems: 'center',
  },
  repeatItemLeft: {
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  },
  repeatItemRight: {
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  },
  daysContainer: {
    maxWidth: '100%',
    gap: 6,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: '10%',
    marginTop: '6%',
  },
  dayButton: {
    flex: 1,
    height: 46,
    padding: 8,
    borderWidth: 1,
    marginBottom: '2%',
  },
  buttonText: {
    fontSize: 16,
    textAlign: 'center',
  },
  btnSelectedGreen: {
    backgroundColor: '#59C09B',
  },
  buttonTextWhite: {
    color: 'white',
    textAlign: 'center',  
  },
  textbtn: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1, // Force le texte à occuper l'espace disponible
    
  },
  switchBtn: {
    marginTop: 20,
    marginBottom: 2.5,
    flexDirection: 'row',
    alignItems: 'center', // Alignement vertical
    justifyContent: 'space-between', // Espacement texte/bouton
    width: '100%', // Prend toute la largeur
  },
  parityContainer: {
    gap: 15,
  },
  twoSliders: {
    gap: 15,
  },
  sliderText: {
    fontSize: 18,
    fontWeight: '500',
    marginVertical: 10,
  },
  btnContainer: {
    width: '90%', // Réduit la largeur pour éviter le collage
    alignSelf: 'center', // Centre le conteneur
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20, // Espace entre les boutons
  },
  inputContainer: {
    marginTop: 20,
    marginBottom: 10,
  },
  infoLineText: {
    position: 'absolute',
    top: -10,
    backgroundColor: 'white',
    left: 20,
    paddingHorizontal: 10,
  },
  infoLineInput: {
    height: 36,
    borderWidth: 1,
    borderRadius: 15,
    paddingLeft: 20,
    paddingTop: 10,
    paddingBottom: 5,
  },
  dateContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical:'5%',
  },
});