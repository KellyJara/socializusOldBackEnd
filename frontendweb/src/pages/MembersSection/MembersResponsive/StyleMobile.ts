import {StyleSheet} from 'react-native';

const stylesMobile = StyleSheet.create({
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'gray',
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonNav: {
    flex: 1,
    borderRightColor: 'rgb(255, 255, 255)',
    justifyContent: 'center',
    height: 50,
  },
  memberContainer: {
    justifyContent: 'space-between',
  },
  searchContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
    paddingBottom: 15,
    borderColor: '#59c09b',
    borderWidth: 1,
    height: '5%',
  },
   secondaryMenuContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: '3%',
    paddingRight: '3%',
  },
});

export default stylesMobile;