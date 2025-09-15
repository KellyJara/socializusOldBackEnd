import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  card: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: '5%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    minHeight: 87,
    maxHeight: 'auto',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    borderColor: 'transparent',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    // elevation: 4,
  },
  textContainer: {
    flex: 0.7,
    justifyContent: 'flex-start',
  },
  clockContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'flex-start',
  },
  unpressedCard: {
    backgroundColor: '#B6DFD0', // Couleur pour les notifications non lues
  },
  pressedCard: {
    backgroundColor: '#FFFFFF', // Couleur pour les notifications lues
  },
  text: {
    fontSize: 16,
  },
  textClock: {
    fontSize: 14,
  },
  NotificationsVectors: {
    width: 30,
    height: 30,
  },
});