// Fr  Styles de CreateActivityManageInviteScreen( FrameFigma035 et FrameFigma036 )
// En  Styles of CreateActivityManageInviteScreen( FrameFigma035 et FrameFigma036 )


import { StyleSheet } from 'react-native';

const Web = StyleSheet.create({
  container: {
    flex: 1,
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
  manageContainer: {
    marginTop: 22,
    marginBottom: 50,
  },
  inviteContainer: {
    marginTop: 20,
  },
  buttonContainer: {
    width: '100%',
  },
  BarreVerticale:{
    width: 2,
    marginTop: 20,
    backgroundColor: '#000'
  }

});

export default Web;
