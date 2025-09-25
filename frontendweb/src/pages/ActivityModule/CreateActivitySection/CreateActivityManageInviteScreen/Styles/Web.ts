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
