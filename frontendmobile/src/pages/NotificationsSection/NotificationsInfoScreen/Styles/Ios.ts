import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
container: {
    padding: 12,
    backgroundColor: '#fff',
  },

  header: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 12,
},

closeIcon: {
  position: 'absolute',
  top: 16,
  right: 16,
},
  notificationCard: {
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    shadowColor: '#ccc',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  primaryCard: {
    backgroundColor: '#d3f2ee',
  },
  defaultCard: {
    backgroundColor: '#f4f4f4',
  },
  focusedCard: {
    borderColor: '#007AFF',
    borderWidth: 1.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellIcon: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  notificationText: {
    flex: 1,
    fontSize: 14,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  clockIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },
  dateText: {
    fontSize: 12,
    color: '#666',
  },
  muteBell:{
    justifyContent:'flex-end',
    right:0,
    width: 50,
    height: 50,
  },
   sectionTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 12,
    padding:15,
  },
  });
  
  export default styles;