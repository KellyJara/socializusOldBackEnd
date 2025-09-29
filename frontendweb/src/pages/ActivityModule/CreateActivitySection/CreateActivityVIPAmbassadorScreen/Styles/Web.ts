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
