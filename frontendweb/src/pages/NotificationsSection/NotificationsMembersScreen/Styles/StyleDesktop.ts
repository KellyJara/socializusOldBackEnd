import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
container: {
    flex: 1,
    padding: 0,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    marginLeft: 10,
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 12,
    paddingBottom:8,
  },
  notificationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    padding: 12,
    borderRadius: 8,
  },
  highlight: {
    backgroundColor: '#e7f3f0',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  textContent: {
    flex: 1,
  },
  notificationText: {
    fontSize: 14,
    color: '#333',
  },
  bold: {
    fontWeight: 'bold',
  },
  time: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  });
  
  export default styles;