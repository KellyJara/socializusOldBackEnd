//Fr Styles de Code (FrameFigma031,FrameFigma032A,FrameFigma035A) (FrameFigma037A) (FrameFigma031) (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma035A,FrameFigma035B)
//En Styles of Code (FrameFigma031,FrameFigma032A,FrameFigma035A) (FrameFigma037A) (FrameFigma031) (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma035A,FrameFigma035B)

import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 50,
  
  },

  iconLeft: {
    position: 'absolute',
    paddingLeft: '4%'
  },

  focusedInput: {
    borderWidth: 1,
    borderColor: 'transparent',
    fontSize: 18,
    outlineStyle: 'none' as any,
    height: '100%',
    width: '100%',
    paddingLeft: '12%',
  },
  Input: {
    height: 50, 
    fontSize: 16,
    outlineStyle: 'none' as any,
    paddingLeft: '12%',
  },
  
  inputContainer: {
    height: 50,
    width: '100%',
    borderRadius: 25,
    justifyContent:'center',
    backgroundColor: '#F0EEE9',
  },
  
  focusedInput2: {
    height:'100%',
    width:'100%',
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
    height:50,
    borderWidth: 1,
  },
  
  iconRight: {
    position: 'absolute',
    width: 'auto',
    right: '3%' ,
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


