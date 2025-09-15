import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 1,
  },
  leftPane: {
    width: '30%',
    borderRightWidth: 2,
    borderColor: '#ccc',
  },
  rightPane: {
    width: '70%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privateMessageHelperContainer: {
    justifyContent: 'center',
    width: '100%',
    flex: 1,
    padding: '10%',
    borderBottomColor: '#ccc',
    borderBottomWidth: 2,
  },
  privateMessageHelperText: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: 'black',
    fontFamily: 'Poppins, sans-serif',
  },
});

export default styles;
