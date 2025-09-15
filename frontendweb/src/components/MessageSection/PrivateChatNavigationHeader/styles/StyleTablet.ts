import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  customizedHeader: {
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#59c09b',
    height: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  previousButton: {
    backgroundColor: 'white',
    borderRadius: 20,
    width: 'auto',
  },
  optionsButton: {
    backgroundColor: '#59c09b',
    borderRadius: 20,
    width: 10,
    right: "2%",
    top: '0%'
  },
  receiverName: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  receiverContainer: {
    width: '70%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    borderRadius: 100,
  },
});

export default styles;
