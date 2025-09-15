import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonNav: {
    flex: 1,
    borderRightColor: 'rgb(255, 255, 255)',
    justifyContent: 'center',
    height: 50,
  },
  noOutline: {
    outlineWidth: 0,
  },

  container: {
    flex: 1,
    marginTop: 10,
  },
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'gray',
  },
  button: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
  },
  text: {
    color: 'white',
  },
  separator: {
    height: '80%',
    width: 1,
    backgroundColor: 'white',
    marginTop: 5,
  },
  secondaryMenuContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: '7.5%',
    paddingRight: '30%',
  },

  smallSeparator: {
    width: 1,
    backgroundColor: 'white',
    marginTop: 2,
    height: '80%',
  },

  smallButton: {
    flex: 1,
    padding: 5,
    alignItems: 'center',
  },
  smallText: {
    color: 'white',
    fontSize: 12,
  },
  searchContainer: {
    flex: 1, // prend tout l’espace restant
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderColor: '#59c09b',
    borderWidth: 1,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    width: '100%',
  },
  screenContainer: {
    flex: 1,
    marginTop: 20,
  },
  legendCircleGray: {
    width: 15,
    height: 15,
    borderColor: '#9D9D9D',
    borderWidth: 2,
    borderRadius: 15,
  },
  legendCircleBlue: {
    width: 15,
    height: 15,
    borderColor: '#65B3EA',
    borderWidth: 2,
    borderRadius: 15,
  },
  legendItems: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    margin: 20,
  },
  legendText: {
    fontFamily: 'Poppins',
    fontSize: 14,
  },
  titleContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#59c09b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },

  activeIconCircle: {
    backgroundColor: '#ffffff', // blanc quand actif
    borderColor: '#59c09b', // bordure verte
  },

  proText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000', // ou blanc si tu veux en mode inversé
  },
  mainContainer: {
    flexDirection: 'row',
    flex: 1,
    width: '100%',
  },

  leftColumn: {
    width: '65%', // Ajuste selon ce que tu veux
    padding: 10,
    flex: 1,
  },

  rightColumn: {
    width: '35%',
    padding: 10,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },

  rightTop: {
    flexGrow: 1,
    flex: 1,
    marginBottom: 10,
  },

  rightBottom: {
    flexGrow: 2,
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#59c09b',
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerRowLeft: {
    flexDirection: 'row',
    backgroundColor: '#59c09b',
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerRowRight: {
    flexDirection: 'row',
    backgroundColor: '#59c09b',
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerTitleLeft: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 20,
    width: '65%', // correspond à leftColumn
  },

  headerRight: {
    width: '35%', // correspond à rightColumn
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 8,
  },

  headerTitleSmall: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
  },

  membersWithTopListsRow: {
    flexDirection: 'row',
    width: '100%',
    flex: 1,
  },

  membersGrid: {
    width: '85%', // ou 70%
    flex: 1,
  },

  topListsBox: {
    width: '15%', // ou 30%
    paddingLeft: 10,
  },
});

export default styles;