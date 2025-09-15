import {StyleSheet, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },

  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 2,
    maxWidth: 450,
    width: '85%',
    marginBottom: '5%',
    padding: 15,
  },

  modalHeader: {
    alignItems: 'center',
    marginTop: '2%',
  },

  vectorHeader: {
    width: '10%',
  },

  modalTitle: {
    textAlign: 'center',
    fontSize: 20,
    marginTop: '2%',
  },

  modalOptionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: '2%',
  },

  modalOption: {
    flex: 1,
    borderRadius: width * 0.003125,
    alignItems: 'center',
  },

  modalOptionCircle: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  locationInsideCircle: {
    position: 'absolute',
    width: 30,
    height: 30,
  },

  vectorInsideCircle: {
    position: 'absolute',
  },

  activeModalOptionCircle: {
    borderColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    backgroundColor: 'rgba(243, 243, 243, 0.64)',
    borderRadius: 12,
  },

  locationButtonText: {
    color: '#007AFF',
    fontSize: width * 0.01,
  },

  modalOptionText: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: '5%',
  },

  modalOptionCancel: {
    backgroundColor: '#59C09B',
    margin: '1%',
  },

  modalOptionCancelText: {
    justifyContent: 'center',
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default styles;
