import {StyleSheet} from 'react-native';

export default StyleSheet.create({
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
});
