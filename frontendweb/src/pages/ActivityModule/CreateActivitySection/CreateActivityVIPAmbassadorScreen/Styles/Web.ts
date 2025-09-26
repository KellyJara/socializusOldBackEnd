// Fr  Styles de CreateActivityVIPAmbassadorScreen( FrameFigma039 et FrameFigma040 )
// En  Styles of CreateActivityVIPAmbassadorScreen( FrameFigma039 et FrameFigma040 )


import { StyleSheet } from 'react-native';

const Web = StyleSheet.create({
  container: {
    flex: 1,
    width: 700,
    justifyContent: 'space-between',
  },
  titleContainer: {
    width: '100%',
    alignItems: 'center',
  },
  bande:{
    width: '100%',
    height: 45,
    justifyContent: 'center',
    alignItems: 'center'
  },
  bandeTitle:{
    fontWeight: 'bold',
    fontSize: 25,
    color: '#FFF',
  },
  titleActivity: {
    width: '50%',
  },
  mediumContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  vipContainer: {
    marginTop: 45,
    marginBottom: 50,
    width: 610,
  },
  ambassadorContainer: {
    width: '30%',
    marginTop: 20,
  },
  buttonContainer: {
    width: "100%",
  },
/*  BarreVerticale:{
    width: 2,
    marginTop: 20,
    backgroundColor: '#000'
  }*/

});

export default Web;
