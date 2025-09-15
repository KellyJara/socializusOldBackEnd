import { StyleSheet,  } from 'react-native';


const styles = StyleSheet.create({
  column: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxShadow: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  // Header Styles
  headerBox: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#797B7A',
    backgroundColor: '#8D9FA9',
    paddingHorizontal: '2%',
  },
  headerColumn: {
    backgroundColor: '#556774',
    borderColor: 'white',
    padding: 5,
  },
  headerText: {
    marginRight: 5,
    fontWeight: 'bold',
    color: '#fff',
  },

  // Activity Row Styles
  activityRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#797B7A',
    marginHorizontal: '2%',
  },
  activityRowAlt: {
    backgroundColor: '#f2f2f2',
  },
  activityDate: {
    width: 100,
  },
  activityTitleContainer: {
    flexDirection: 'row',
    flex: 2,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  activityTitleText: {
    fontWeight: 'bold',
    color: '#59C19C',
  },
  fleche: {
    fontSize: 18,
    color: '#59C19C',
  },
  activityAttendees: {
    width: 100,
  },
  activityOrganizer: {
    width: 100,
    overflow: 'hidden',
    paddingLeft: 5,
    paddingRight: 5,
    borderColor: 'white',
  },



  // Mobile/Web Overrides for container and layout
  container: {
    flex: 1,
    paddingTop: 10,
  },
});

export default styles;
