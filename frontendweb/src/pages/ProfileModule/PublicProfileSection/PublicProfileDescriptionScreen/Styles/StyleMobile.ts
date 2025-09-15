import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
  },
  profileImage: {
    width: '100%',
    height: 450,
  },
  userName: {
    width:'25%',
    fontSize: 18,
  },
  editButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    borderRadius: 4,
    position: 'absolute',
    right: 20, // Ajouté une marge droite pour espacer l'élément du bord
    margin: 20,
    padding: 10,
    backgroundColor: 'white',
  },
  editButtonText: {
    marginLeft: 5,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#59C09B',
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
    elevation:5,
  },
  pointsTextBelowCup: {
    fontWeight: '700',
  },
  infosContainer: {
    alignContent: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginVertical: 10,
  },
  info: {
    fontWeight: '700',
    paddingHorizontal: 16,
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
  infosContainer2: {
    width: '100%',
    flexDirection: 'row',
    marginVertical: 10,
    alignItems: 'flex-end',
    justifyContent: 'space-around',
  },
  info2Text: {
    fontSize:18,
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
    backgroundColor: '#62A1FF',
  },
  chatButton: {
    backgroundColor: '#B85EB7',
  },
  blockButton: {
    backgroundColor: '#FF0000',
  },
  btnsAmiContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 3,
  },
  buttonText: {
    color: '#FFFFFF',
  },
  separator: {
    width: '90%',
    height: 1,
    backgroundColor: '#F1F1F1',
    borderRadius: 1,
    marginVertical: 5,
}

});

export default styles;
