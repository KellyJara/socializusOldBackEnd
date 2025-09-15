import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  fab: {
    position: 'absolute',
    bottom: -300,
    left: 20,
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
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  DateAndIconFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', 
    marginVertical:12,
    padding: 4,
    marginBottom: 20,
  },
  dateContainer: {
    width:'100%',
    height: 60,
    paddingTop:20,
    flexDirection: 'row',
    alignItems: 'center',
    position : 'absolute',
    backgroundColor:'white',
  },
  DisplayDate: {
    fontSize: 18,
    fontWeight: 'bold',
    borderRadius: 10,
    textAlign: 'center',
    marginLeft:'2%',
  },
  button: {
    backgroundColor: '#59C09B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    minWidth: 100,
    height: 40,
    marginLeft: 'auto',
    marginRight: 10,
  },
  text: {
    color: 'white',
    marginLeft: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  listHeaderContainer: {
    height: 60,
    marginTop: 10,
  },
 centeredText: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },
  fixedDateContainer:{
    position: 'absolute',
    flexDirection: 'row-reverse',
    width: '100%',
    zIndex: 100,
    marginTop: 3,
  }
  
});

export default styles;
