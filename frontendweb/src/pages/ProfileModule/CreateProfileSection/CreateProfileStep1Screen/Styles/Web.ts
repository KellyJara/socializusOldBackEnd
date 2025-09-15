import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    width: '100%',
  },

  content: {
    alignItems: 'center',
    maxWidth: 425,
    width: '100%',
  },

  containerSexe: {
    width: '100%',
    flexDirection: 'row',
    marginTop: '10%',
    justifyContent: 'center',
  },

  pressableMale: {
    height: '100%',
    borderWidth: 1,
    width: '45%',
    borderTopLeftRadius: 13,
    borderBottomLeftRadius: 13,
    padding: 5,
  },
  male: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressableFemale: {
    height: '100%',
    borderWidth: 1,
    width: '45%',
    borderTopRightRadius: 13,
    borderBottomRightRadius: 13,
    padding: 5,
  },
  female: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginHorizontal: '5%',
  },
  textBtn: {
    alignItems: 'center',
    width: '60%',
  },
  textBtnF: {
    alignItems: 'center',
  },
  textSexe: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  activePressable: {
    backgroundColor: '#59C09B',
  },
  containerAccount: {
    width: '100%',
    marginTop: '10%',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  personal: {
    borderWidth: 1,
    width: '45%',
    borderTopLeftRadius: 13,
    borderBottomLeftRadius: 13,
    padding: 7,
    height: 58,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pro: {
    borderWidth: 1,
    width: '45%',
    borderTopRightRadius: 13,
    borderBottomRightRadius: 13,
    padding: 7,
    height: 58,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textAccount: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  activeAccount: {
    backgroundColor: '#59C09B',
  },
  btnContainer: {
    width: '80%',
    alignItems: 'center',
    marginTop: '10%',
  },
  headerError: {
    backgroundColor: 'red',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
