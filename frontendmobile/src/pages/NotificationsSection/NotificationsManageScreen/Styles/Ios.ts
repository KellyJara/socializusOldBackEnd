import { StyleSheet } from 'react-native';

const StylesWeb = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'left',
    color: '#333',
  },

  TextParent:{
    fontSize: 20,
    fontWeight:'bold',
  },

  TextChild:{
    fontSize: 16,
  },
  
  notificationContainer: {
    marginBottom: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  childRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    paddingLeft: 32,
    borderRadius: 10,
    marginVertical: 6,
    backgroundColor: '#f5f5f5',
  },
  childLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default StylesWeb;
