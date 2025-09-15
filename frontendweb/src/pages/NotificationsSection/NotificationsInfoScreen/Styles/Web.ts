import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
container: {
    padding: 12,
    backgroundColor: '#fff',
    flex:1,
  },

 header: {
  position: 'relative', // important pour que le bouton se positionne à l'intérieur
  paddingTop: 16,
  paddingHorizontal: 16,
  paddingBottom: 8,
  backgroundColor: 'white', // ou ce que tu veux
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
      position: 'absolute',
      bottom: 20,
      right: 20,
      backgroundColor: 'white',
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      borderColor: '#00000080',
      borderWidth: 1,
    },
     sectionTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 12,
    padding:15,
  },
  });
  
  export default styles;