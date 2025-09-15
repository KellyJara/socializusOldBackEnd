import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollViewContainer: {
    flex: 1,
    paddingLeft: '5%',
    paddingRight: '3%',
    paddingTop: -60,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#59c09b',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1%',
    height: '5%',
  },
  headerTitle: {
    //marginTop: -20,
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    //alignItems:'center',
    //width: '100%',
  },
  firstSection: {
    width: '100%',
    //height:'20%',
    flexDirection: 'row',
  },
  description: {
    flexDirection: 'column',
    width: '35%',
  },
  langue: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    width: '65%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: '2%',
  },
  sectionTitle2: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: '2%',
  },
  sectionTitle4: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: '2%',
    //width: '5%',
  },
  inputMoreOnYou: {
    width: '90%',
    justifyContent: 'center',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 10,
    paddingTop: 5,
    color: 'grey',
    height: '100%',
  },
  topicTitle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle3: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: '1%',
    marginTop: '1.5%',
    //width: '100%',
  },
  activitiesContainer: {
    width: '90%',
    marginBottom: 120,
    marginLeft: '6.5%',
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    color: 'black',
  },
  activityCard: {
    width: '9.5%',
    marginVertical: '2%',
    marginHorizontal: '1%',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000', // Couleur de l'ombre
    shadowOffset: {width: 0, height: 4}, // Décalages horizontal et vertical
    shadowOpacity: 0.25, // Opacité de l'ombre (0.25 correspond à #40 en hexadécimal)
    shadowRadius: 4, // Rayon de flou
    elevation: 2, // Valeur approximative pour Android
  },
  activityTitle: {
    marginBottom: 3,
    fontSize: 12.5,
    paddingTop: 3,
  },
  flagsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: '2%',
    justifyContent: 'space-between',
  },
  flagWrapper: {
    width: '8%',
    marginVertical: '2%',
    backgroundColor: '#FFFFFF', // Default background color
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#59C09B',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  flagWrapperSelected: {
    backgroundColor: '#59C09B', // Background color when selected
  },
  persoContainer: {
    flexDirection: 'column-reverse',
    justifyContent: 'flex-start',
    width: '95%',
    height: '26%',
    //flexWrap: 'wrap',
    marginBottom: '2%',
  },
  sectionGroup: {
    flexDirection: 'row',
    marginTop: '2%',
    width: '100%',
  },
  sectionPerso: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: '2%',
    //marginLeft: '3%',
    marginRight: '3%',
    //justifyContent:'',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  buttonGroup2: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    //flexWrap: 'wrap',
  },
  button: {
    backgroundColor: 'white',
    paddingHorizontal: '0.6%',
    justifyContent: 'center',
    marginLeft: '6%',
    paddingLeft: '2%',
    marginTop: '1%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#59C09B',
    width: '127%',
    height: '108%',
    shadowColor: '#000000', // Couleur de l'ombre
    shadowOffset: {width: 0, height: 4}, // Décalages horizontal et vertical
    shadowOpacity: 0.25, // Opacité de l'ombre (0.25 correspond à #40 en hexadécimal)
    shadowRadius: 4, // Rayon de flou
    elevation: 2, // Valeur approximative pour Android
  },
  button2: {
    //marginTop:'3%',
    marginLeft: '3%',
    backgroundColor: 'white',
    paddingLeft: '5%',
    //paddingTop: '3%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#59C09B',
    width: '50%',
    height: '110%',
    shadowColor: '#000000', // Couleur de l'ombre
    shadowOffset: {width: 0, height: 4}, // Décalages horizontal et vertical
    shadowOpacity: 0.25, // Opacité de l'ombre (0.25 correspond à #40 en hexadécimal)
    shadowRadius: 4, // Rayon de flou
    elevation: 2, // Valeur approximative pour Android
    justifyContent: 'center',
  },
  buttonSelected: {
    backgroundColor: '#59C09B',
  },
  buttonText: {
    fontSize: 13,
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'black',
  },
  buttonTextSelected: {
    color: 'white',
  },
  studyContainer: {},
});
