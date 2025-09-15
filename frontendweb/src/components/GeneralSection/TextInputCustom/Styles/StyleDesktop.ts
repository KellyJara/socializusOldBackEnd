//Fr Styles de Code (FrameFigma031,FrameFigma032A,FrameFigma035A) (FrameFigma037A) (FrameFigma031) (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma035A,FrameFigma035B)
//En Styles of Code (FrameFigma031,FrameFigma032A,FrameFigma035A) (FrameFigma037A) (FrameFigma031) (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma035A,FrameFigma035B)

import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 40,
    minHeight: 30,
    zIndex: -1,
    marginBottom:'3%',
  },

  iconLeft: {
    position: 'absolute',
    paddingLeft: '4%',
    width:20,
    height: 20,
  },

  focusedInput: {
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 25,
    fontSize: 18,
    height: 40,
    width: '100%',
    paddingLeft: '12%',
  },
  Input: {
    height: '100%',
    fontSize: 16,
    paddingLeft: '12%',
  },

  inputContainer: {
    height: '100%',
    width: '100%',
    borderRadius: 25,
    justifyContent: 'center',
    backgroundColor: '#F0EEE9',
  },

  focusedInput2: {
    height: '100%',
    width: '100%',
    fontSize: 18,
    backgroundColor: '#F0EEE9',
    borderColor: 'transparent',
    borderWidth: 1,
  },

  placeholder: {
    overflow: 'hidden',
    fontSize: 18,
    fontWeight: '400',
    borderWidth: 1,
  },
  input2: {
    textAlignVertical: 'center',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    borderWidth: 1,
  },

  iconRight: {
    position: 'absolute',
    width: 'auto',
    right: '3%',
    borderRadius: 50,
    zIndex: 2,
    borderWidth: 1,
  },
  inconPressIN: {
    backgroundColor: 'grey',
    opacity: 0.6,
    borderWidth: 1,
  },
  iconEye: {
    position: 'absolute',
    right: 10,
    zIndex: 1,
    marginTop: -2,
  },
});
