// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )


import { StyleSheet } from 'react-native';

const Web = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    justifyContent: 'flex-start',
  },
  titleContainer: {
    width: '100%',
    alignItems: 'center',
  },
  bande:{
    width: '100%',
    height: 45,
    backgroundColor: '#59C09B',
    justifyContent: 'center',
    alignItems: 'center'
  },
  bandeTitle:{
    fontWeight: 'bold',
    fontSize: 25,
    color: '#FFF',
  },
  titleActivity: {
    alignItems: 'center'
  },
  titleText:{
    fontWeight: "bold",
    fontSize: 22,
    textAlign: "center"
  },
  mediumContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  inputDescription: {
    marginTop: 10,
    marginBottom: 10,
    height: '100%',
    width: '40%',
  },
  topicPhoto: {
    width: '40%',
    marginTop: 10,
    marginBottom: 10,
  },
  topic:{
    flexGrow: 1
  },
  photo:{
    flexGrow: 1
  },
  buttonContainer: {
    flex: 1, 
    height: 70,
    width: '100%',
  },

});

export default Web;
