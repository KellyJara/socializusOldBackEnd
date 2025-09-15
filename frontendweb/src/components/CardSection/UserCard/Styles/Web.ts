import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  profileImageContainer: {
    flex: 1,
    aspectRatio: 1 / 1,
    maxWidth: '50%',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    margin: '5%',
    maxWidth: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
  },
  iconAchive: {
    top: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 150,
    padding: 3,
    aspectRatio: 1.2 / 1,
    width: '20%',
  },
  statusOnline: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2AE09F',
    position: 'absolute',
    right: 0,
    top: 0,
    borderWidth: 0.2,
    borderColor: '#000000',
  },
  textWhite: {
    color: 'white',
    textAlign: 'left',
    fontSize: 18,
    fontWeight: '400',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  textWhiteSmall: {
    color: 'white',
    textAlign: 'left',
    fontSize: 15,
    fontWeight: '400',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  rowInfo: {
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowIcon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  likeButton: {
    padding: 10,
  },
});

export default styles;