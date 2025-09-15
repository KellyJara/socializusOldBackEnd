// StyleDesktop.js

import {StyleSheet} from 'react-native';

const StyleDesktop = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    zIndex: -1,
    maxHeight: 55
    //shadowColor: 'rgba(0, 0, 0, 0.5)',  // Ombre pour le style
    //shadowOffset: { width: 0, height: 3 },
    //shadowOpacity: 0.5,
    //shadowRadius: 5,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  tabText: {
    marginLeft: 6,
  },
  burgerButton: {
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
    padding: 10,
  },
  line: {
    height: 2,
    width: 35,
    backgroundColor: 'black',
    marginVertical: 2,
  },
  menuBtn: {
    alignItems: 'center',
    marginTop: 5,
  },
  menuText: {
    fontSize: 13,
    color: 'black',
  },
});

export default StyleDesktop;
