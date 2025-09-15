import {StyleSheet} from 'react-native';

const stylesWeb = StyleSheet.create({
  container: {
    flex: 1,
  },

  countryWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0EEE9',
    borderRadius: 25,
    borderColor: '#000',
    width: '100%',
    height: 'auto',
    padding: 15,
  },

  flagContainer: {
    alignItems: 'center',
    height: '100%',
  },

  flagSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  select: {
    fontSize: 14,
    backgroundColor: 'transparent',
    fontFamily: 'Segoe UI Emoji',
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 12,
    textAlign: 'left',
    paddingLeft: 10,
  },

  countryButton: {
    backgroundColor: 'transparent',
    padding: 10,
    borderRadius: 5,
    borderColor: '#ccc',
    marginRight: 10,
  },

  countryText: {
    fontSize: 16,
    fontFamily: 'Segoe UI Emoji',
  },

  countryItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#F0EEE9',
  },

  modalContainer: {
    backgroundColor: 'white',
    width: '80%',
    maxHeight: '70%',
    borderRadius: 10,
    padding: 15,
  },

  flagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  flagImage: {
    width: 30,
    height: 20,
    marginRight: 8,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default stylesWeb;
