//Fr Styles de AddressAutoPicker AddressAutoPickerActivites (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma041) (FrameFigma031,FrameFigma032A,FrameFigma035A)
//En Styles of AddressAutoPicker AddressAutoPickerActivites (FrameFigma032A,FrameFigma032B,FrameFigma032C) (FrameFigma041) (FrameFigma031,FrameFigma032A,FrameFigma035A)

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
container:{
    width: '100%',
},
  scrollView: {
    flex: 1,
    backgroundColor: 'gray',  // Fond gris
  },
  scrollViewContainer: {
    flexGrow: 1,  
    justifyContent: 'center',  
    padding: 5, 
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  suggestionsContainer: {
    maxHeight: 200,  
    backgroundColor: 'white',
    borderColor: 'lightgray',
    borderWidth: 1,
    width: '100%',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,  
  },
  suggestion: {
    //padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'lightgray',
    fontSize: 16,
    color: 'black',
  },
});
