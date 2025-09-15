import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
  },
  profileImage: {
    width: '100%',
    height: 380,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 15
  },
  editButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    borderRadius: 4,
    position: 'absolute',
    right: 0,
    margin: 20,
    padding: 10,
    backgroundColor: 'white',
  },
  editButtonText: {
    marginLeft: 5,
    fontSize: 10,
    textAlign: 'center',
  },
  likeButton: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    zIndex: 1,
  },
  cupIconContainer: {
    marginTop: -30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cupIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F1F1',
    borderRadius: 150,
    padding: 3,
  },
  pointsTextBelowCup: {
    fontWeight: '700',
  },
  infosContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-start',
  flexWrap: 'wrap', 
  marginVertical: 10,
},

infoGroup: {
  flexDirection: 'row',
  alignItems: 'center',
  marginRight: 16, 
},

label: {
  fontWeight: 'bold',
  fontSize: 16,
  marginRight: 4,
  color: '#000',
},

value: {
  fontSize: 16,
  color: '#444',
},

  info: {
    fontWeight: '700',
    paddingHorizontal: 16
  },
  infosContainer2: {
    width: '100%',
    flexDirection: 'row',
    marginVertical: 10,
    alignItems: 'flex-end',
    justifyContent: 'space-around'
  },
  info2Text: {
    paddingHorizontal: 15
  },
  infosCityRow: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    alignItems: 'flex-end',
  },
  actionButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flex: 1,             
    height: '100%',           
    marginRight: 5,
    marginLeft: 5,
  },
  addFriendButton: {
    backgroundColor: `#62A1FF`,
  },
  chatButton: {
    backgroundColor: `#B85EB7`,
  },
  blockButton: {
    backgroundColor: `#FF0000`,
  },
  vectorIcon: {
  position: 'absolute',
  left: '10%', 
},
  unBlockButton: {
    backgroundColor: `#00BA00`,
    height:'100%',
  },
  btnsAmiContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 3
  },
  buttonText: {
    color: `#FFFFFF`,
    marginLeft: '25%',
    width: '100%',
    textAlign: 'center'
  },
  statusOnline: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2AE09F',
    position: 'absolute',
    right: 10,
    top: 10,
    borderWidth: 0.2,
    borderColor: '#000000',
  },
});
