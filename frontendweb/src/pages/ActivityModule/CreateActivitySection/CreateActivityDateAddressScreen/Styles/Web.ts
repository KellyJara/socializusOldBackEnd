// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )


import { StyleSheet } from 'react-native';

const Web = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    width: 1100
  },
  titleContainer: {
    width: '100%',
    alignItems: 'center',
  },
  bande:{
    flex: 1,
    width: '100%',
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  bandeTitle:{
    width: 800,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 25,
    color: '#FFF',
    marginRight: 150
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
