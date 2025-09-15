import { StyleSheet } from 'react-native';

const stylesAndroid = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  countryWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0EEE9',
    borderRadius: 25,
    borderColor: '#000',
    width: '100%',
    height: 60,
    padding: 15,
    borderWidth: 1,
  },

  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
   select: {
    fontSize: 16,
    backgroundColor: 'transparent',
    fontFamily: 'Segoe UI Emoji',
  },
  input: {
    width: '90%',
    height: 50,
    textAlign: 'left',
    fontSize:12,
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

  flagSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  flagRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  flagImage: {
    width: 30,
    height: 20,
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
