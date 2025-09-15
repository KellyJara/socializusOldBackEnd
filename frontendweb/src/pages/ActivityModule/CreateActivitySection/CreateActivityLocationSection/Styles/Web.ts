// Fr  Styles de EditActivityLocationSection FrameFigma032A FrameFigma032B FrameFigma032C
// En  Styles of EditActivityLocationSection FrameFigma032A FrameFigma032B FrameFigma032C

import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    width:'100%',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30, // dev9_ajou
    marginTop: 5,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 6,
    margin: 5,
    marginBottom: -6,
    borderWidth: 1,
    borderColor: 'rgba(89, 192, 155, 1)', // couleur de la bordure en rgba
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressAutoPicker: {
    paddingHorizontal: '5%',
    zIndex: 2,
    marginBottom: 30,
  },
  map: {
    paddingHorizontal: '5%',
    zIndex: -1,
  },
  inputContainer: {
    paddingHorizontal: '15%',
    fontSize: 16,
    borderWidth: 1,
    borderRadius: 15,
    padding: 10,
  },
  textTitle: {
    paddingHorizontal: 15,
    backgroundColor: 'white',
    fontSize: 13,
    textAlign: 'center',
    position: 'absolute',
    zIndex: 1,
    left: 20,
    top: -10,
  },
  focusedInput: {
    borderColor: 'rgba(0, 0, 0, 0)',
  },
  switchBtn: {
    marginVertical: 10,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 13,
  },
  textbtn: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  description : {fontSize: 14,textAlign: 'left',marginBottom: 15,marginLeft : 10, color : "grey"},
  textPosbtn: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  btnContainer: {
    width: '100%',
    alignContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: '5%',
    paddingVertical: '5%',
    justifyContent: "space-between",
  },
  errorText: {
    backgroundColor: 'red',
    color: 'white',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    textAlign: 'center',
  },
  placeholder: {
    padding: 10,
    // backgroundColor: '#f0f0f0',
    borderRadius: 5,
    textAlign: 'center',
  },
});
