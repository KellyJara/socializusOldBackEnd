import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  topBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#59C09B',
    paddingHorizontal: 10,
    height: 60,
    alignItems: 'center',
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#45a186',
  },
  activeTab: {
    backgroundColor: '#fff',
  },
  tabText: {
    color: '#fff',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#59C09B',
  },
});

export default styles;