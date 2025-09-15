import { StyleSheet } from 'react-native';

const stylesAndroid = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  select: {
    height: 50,
    fontSize: 16,
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
    fontFamily: 'Segoe UI Emoji'
  },
  input: {
    width: '100%',
    height: 55,
    paddingVertical: 10,
    paddingHorizontal: '15%',
    fontSize: 16,
    backgroundColor: '#F0EEE9',
  },

  
  inputFocused: {
    borderColor: '#000',
    borderWidth: 1,
  },

  countryButton: {
    backgroundColor: 'transparent',
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
  },
  countryText: {
    fontSize: 16,
    fontFamily: 'Segoe UI Emoji'
  },
  countryItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#F0EEE9',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  placeholderText: {
    fontSize: 16,
    color: '#888',
  },
  countryWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0EEE9',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#000',
    width: '100%',
  },
  flagSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  flagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // Ou `marginRight: 8` si `gap` ne fonctionne pas dans RN
  },
  flagImage: {
    width: 30,
    height: 20,
    marginRight: 8,
  },

  flagContainer: {
    alignItems: 'center',
    height: '100%',
  },

    modalBackdrop: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},
});

export default stylesAndroid;
