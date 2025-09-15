import { StyleSheet } from 'react-native';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'left',
    color: '#333',
  },

  TextParent:{
    fontSize: 18,
    fontWeight:'bold',
  },

  TextChild:{
    fontSize: 16,
    fontWeight: '400',
  },
  notificationContainer: {
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom:8,
  },
  childRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    
    padding: 4,
    borderRadius: 10,
    marginVertical: 2,
  },
  childLabelRow: {
    width:'80%',
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default Styles;
