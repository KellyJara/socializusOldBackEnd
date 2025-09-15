import { StyleSheet } from 'react-native';

const StylesIos = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    width: 320,
    paddingVertical: 30,
    paddingHorizontal: 24,
    alignItems: 'center',
    position: 'relative',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  closeIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 1,
    color: '#59C09B',
  },
  message: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    color: '#59C09B',
    fontFamily: 'Poppins',
    marginBottom: 32,
    lineHeight: 26,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  filledButton: {
    backgroundColor: '#59C09B',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  filledButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  outlineButton: {
    borderWidth: 1.5,
    borderColor: '#59C09B',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  outlineButtonText: {
    color: '#59C09B',
    fontWeight: '700',
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    height: 'auto',
  },
});

export default StylesIos;
