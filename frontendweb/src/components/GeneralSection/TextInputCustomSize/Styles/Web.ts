//Fr Styles de Code (FrameFigma031,FrameFigma032A,FrameFigma035A) (FrameFigma037A) (FrameFigma031) (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma035A,FrameFigma035B)
//En Styles of Code (FrameFigma031,FrameFigma032A,FrameFigma035A) (FrameFigma037A) (FrameFigma031) (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma035A,FrameFigma035B)

import { StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    minHeight : 40,
    
    //zIndex: -1,
  },
  input: {
    height: 450,
    borderWidth: 0,
    width: '100%',
    borderRadius: 20,
    zIndex: 0,
    justifyContent:'center',
  },
  
  focusedInput2: {
    height:'100%',
    width:'100%',
    fontSize: 16,
    backgroundColor: '#F0EEE9',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  defaultInput: {
    backgroundColor: '#F0EEE9',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  focusedInput: {
    backgroundColor: '#F0EEE9',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  placeholder: {
    overflow: 'hidden',
    fontSize: 16,
    fontWeight: '400',

  },
  input2: {
    textAlignVertical: 'center',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    
    
  },
  iconLeft: {
    position: 'absolute',
    marginLeft: '4%',
    zIndex: 2,
  },
  iconRight: {
    position: 'absolute',
    width: 'auto',
    right: '3%' ,
    borderRadius: 50,
    zIndex: 2,
  },
  inconPressIN: {
    backgroundColor: 'grey',
    opacity: 0.6,
  },
  iconEye: {
    position: 'absolute',
    right: 10,
    zIndex: 1,
    marginTop: -2,
  },
  noOutline: {
    outlineWidth: 0, // valide pour le web, supprime l'outline
    outlineColor : 'red'
  },
});


