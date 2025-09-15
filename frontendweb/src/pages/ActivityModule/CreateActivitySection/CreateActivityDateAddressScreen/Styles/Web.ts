// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )


import { StyleSheet } from 'react-native';

const Web = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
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
  },
  bandeTitle:{
    textAlign: 'center',
    fontSize: 19,
    color: '#FFF',
  },
  titleActivity: {
    width: '50%',
  },
  mediumContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  dateContainer: {
    marginTop: 22,
    marginBottom: 50,
  },
  addressContainer: {
    width: '40%',
  },
  buttonContainer: {
    flex: 1, 
    height: 70,
    width: '100%',
  },

});

export default Web;
