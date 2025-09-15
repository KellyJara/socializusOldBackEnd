import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  contentContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
  },
  rightContainer: {
    width: '55%', // ou flex: 1
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: 10,
  },

  leftContainer: {
    width: '45%', // ou flex: 1
    flexDirection: 'column',
    paddingRight: 10,
  },
  aboutDescription: {
    textAlign: 'center',
  },

  flexRowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceEvenly: {
    justifyContent: 'space-evenly',
  },
  profilePhoto: {
    height: 325,
  },
  cupIconContainer: {
    marginTop: -30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  blocksContainer: {
    backgroundColor: '#9d9d9d',
    height: 45,
  },
  profileTab: {
    width: '33%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 20,
  },
  detailsContainer: {
    flexDirection: 'column',
    gap: 10,
  },
  languagesContainer: {
    gap: 5,
  },
  gap: {
    gap: 10,
  },
  bold: {
    fontWeight: 'bold',
  },
  individualEntry: {
    flexDirection: 'row',
    fontSize: 16,
  },
  greenBar: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 25,
    backgroundColor: '#59C09B',
  },
  greenBarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  addFriendButton: {
    borderRadius: 10,
    padding: 10,
    color: `#FFFFFF`,
    backgroundColor: `#62A1FF`,
  },
  chatButton: {
    borderRadius: 10,
    padding: 10,
    color: `#FFFFFF`,
    backgroundColor: `#B85EB7`,
  },
  blockButton: {
    borderRadius: 10,
    padding: 10,
    color: `#FFFFFF`,
    backgroundColor: `#FF0000`,
  },
  pad20: {
    paddingRight: 20,
    paddingLeft: 20,
    marginBottom: 10,
  },
  flags: {
    marginRight: 10,
  },
  langTitle: {
    fontWeight: 'bold',
    width: '40%',
  },
  rightContainerDescription: {
    width: '50%', // ou flex: 1
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: 10,
  },

  leftContainerDescription: {
    width: '50%', // ou flex: 1
    flexDirection: 'column',
    paddingRight: 10,
  },

  contentContainerDescription: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
  },
  editButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
  },
});
