import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({

  // locationButton: {
  //   marginTop: height * 0.015, // Adjusted to 1.5% of screen height
  // },
  // locationButtonText: {
  //   color: '#007AFF',
  //   fontSize: width * 0.04, // Adjusted to 4% of screen width
  // },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: width * 0.90, // Adjusted to 22% of screen width
    backgroundColor: 'white',
    borderRadius: width * 0.025, // Adjusted to 2.5% of screen width for borderRadius
    padding: width * 0.02, // Adjusted to 5% of screen width for padding
    height:height * 0.4,
  },
  modalHeader: {
    alignItems: 'center',
    alignSelf: 'center',
    margin: height * 0.03, // Adjusted to 2% of screen height
    width: width * 0.2, // Adjusted to 20% of screen width
  },
  vectorHeader: {
    height: width * 0.10, // Adjusted to 9% of screen width
    width: width * 0.10, // Adjusted to 9% of screen width
    color: '#1A73E8',
    margin: 1
  },
  modalTitle: {
    textAlign: 'center',
    color:'black',
    fontSize: width * 0.045, // Adjusted to 4.5% of screen width
},
  modalOptionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems:'center',
    backgroundColor:'white'
  },
  modalOption: {
    padding: width * 0.03, // Adjusted to 4% of screen width for padding
    borderRadius: width * 0.0125, // Adjusted to 1.25% of screen width for borderRadius
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    marginVertical: height * 0.04, // Adjusted to 1% of screen height
    // marginHorizontal: width * 0.025, // Adjusted to 2.5% of screen width
  },
  modalOptionText: {
    fontSize: width * 0.035, // Adjusted to 4% of screen width
    fontWeight: 'bold',
    textAlign:'center',
    marginTop:width * 0.04 // Adjusted to 4% of screen width
  },

  modalOptionCircle: {
    width: width * 0.15, // Adjusted to 15% of screen width
    height: width * 0.15, // Adjusted to 15% of screen width
    marginBottom: height * 0.01, // Adjusted to 1% of screen height
    justifyContent:'center',
    alignItems:'center'
  },
  activeModalOptionCircle: {
    borderColor: '#007AFF',
  },
  modalOptionCancel: {
    width: '100%',
    padding: width * 0.03, // Adjusted to 4% of screen width for padding
    borderRadius: width * 0.0125, // Adjusted to 1.25% of screen width for borderRadius
    backgroundColor: '#59C09B',
    alignItems: 'center',
    marginTop: height * 0.02, // Adjusted to 2% of screen height
  },
  modalOptionCancelText: {
    fontSize: width * 0.04, // Adjusted to 4% of screen width
    fontWeight: 'bold',
    color: 'white',
  },
});
