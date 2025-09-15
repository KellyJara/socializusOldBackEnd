import { StyleSheet, TextStyle, ViewStyle } from 'react-native';

const styles = StyleSheet.create({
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
    elevation: 4,
  } as ViewStyle,
  textContainer: {
    flex: 0.7,
    justifyContent: 'flex-start'
  } as ViewStyle,
  clockContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'flex-start'
  } as ViewStyle,
  unpressedCard: {
    backgroundColor: '#B6DFD0',
  } as ViewStyle,
  pressedCard: {
    backgroundColor: '#F8F8F8',
  } as ViewStyle,
  text: {
    fontSize: 16,
  } as TextStyle,
  NotificationsVectors: {
    width: 30,
    height: 30,
  } as ViewStyle,
  textClock: {
    fontSize: 14,
  } as TextStyle,
});

export default styles;