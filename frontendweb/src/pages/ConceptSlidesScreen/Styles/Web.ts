import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },

  rightContainer: {
      flexDirection: 'column',
      width: '100%',
  },

  imagecontainer: {
    width: 450, 
    height: 400,
  },

  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'stretch',
  },

  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop:'1%'
  },

  container1: {
      width: 450,
  height:'100%',
  },

  titleTxt: {
    overflow: 'hidden',
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 1,
  },

  descriptionContent: {
    marginTop: '20%',
  },

  descriptionTxt: {
    fontSize: 18,
    textAlign: 'center',
    color: 'black',
    lineHeight: 30,
  },
  titleContainer: {
    width: '95%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10
  }
});
