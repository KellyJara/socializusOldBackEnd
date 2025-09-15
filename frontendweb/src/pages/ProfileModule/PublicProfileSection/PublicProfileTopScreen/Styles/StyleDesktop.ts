import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    // padding: 20,
  },
  profileImage: {
    width: '100%',
    overflow: 'hidden',
    aspectRatio: 1 / 1,
    resizeMode: 'cover',
    // borderRadius: 100, // Pour rendre l'image ronde
    // marginBottom: 20,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 15,
  },
  userLikeButtonContainer: {
     position: 'absolute', // 👈 nécessaire pour positionner précisément
    top: 10, // 👈 espace depuis le haut
    left: 10, // 👈 espace depuis la droite
    zIndex: 2, // 👈 s'assurer qu'il est au-dessus
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  likeButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 1,
  },
  cupIconContainer: {
    position: 'absolute', // 👈 nécessaire pour positionner précisément
    top: 10, // 👈 espace depuis le haut
    right: 10, // 👈 espace depuis la droite
    zIndex: 2, // 👈 s'assurer qu'il est au-dessus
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
    flexWrap: 'wrap', // au cas où ça dépasse
    marginVertical: 10,
  },

  infoGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16, // espace entre les groupes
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
    paddingHorizontal: 16,
  },
  infosContainer2: {
    width: '100%',
    flexDirection: 'row',
    marginVertical: 10,
    alignItems: 'flex-end',
    justifyContent: 'space-around',
  },
  info2Text: {
    paddingHorizontal: 15,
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
  btnsAmiContainer: {
    flexDirection: 'row',
    paddingTop: '60%',
    paddingBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 3,
    position: 'absolute',
    bottom: 10
  },
  buttonText: {
    color: `#FFFFFF`,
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
  btnsAmiOnPhoto: {
    position: 'absolute',
    bottom: 20, // 👈 remonte un peu les boutons depuis le bas
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 10,
    zIndex: 2,
  },
});
