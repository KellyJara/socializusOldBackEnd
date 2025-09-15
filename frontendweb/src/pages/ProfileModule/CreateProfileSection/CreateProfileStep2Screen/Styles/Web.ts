import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    flexDirection: 'column',
    width: '100%',
    alignItems: 'center',
  },

  nameContent: {
    maxWidth: 425,
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '2%',
    padding: 20,
  },

  lastName: {
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginTop: '8%',
  },

  firstName: {
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center', // Centrer le contenu horizontalement
    paddingHorizontal: 10, // Ajouter un padding pour éviter le collage aux bords
    marginTop: '2%',
  },

  btnContainer: {
    flexDirection: 'row',
    marginVertical: '10%',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  comment: {
    marginTop: '8%',
    fontSize: 16,
    width: '100%',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    textAlign: 'center',
  },

  headerError: {
    backgroundColor: 'red',
    padding: 20,
    alignItems: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
