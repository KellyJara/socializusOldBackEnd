import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    paddingBottom: 40,
    backgroundColor: '#fff',
    // Ne PAS mettre flex:1 ici, le flexGrow sera dans contentContainerStyle
  },
  scrollContentContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start', // ou 'center' si tu veux centrer le contenu quand peu d'éléments
  },
  titleContainer: {
    width: '80%',
    alignSelf: 'center',
    alignItems: 'center',
    paddingTop: 30,
  },
  titleText: {
    fontWeight: 'bold',
    fontSize: 20,
    textAlign: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingTop: 40,
  },
  switchText: {
    fontWeight: '600',
    fontSize: 20,
  },
  participantHeader: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },
  participantName: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 20,
    flex: 1,
  },
  noParticipants: {
    fontStyle: 'italic',
    fontSize: 16,
    alignSelf: 'center',
  },
  iconMute: {
    alignSelf: 'center',
    marginTop: 20,
  },
  participantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    marginLeft: 20,
    marginRight: 20,
  },
  defaultImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
  },
  participantSeparator: {
    height: 1,
    backgroundColor: '#d4d2d2',
    marginHorizontal: 16,
    marginTop: 8,
  },
  titleTextOpinion: {
    fontWeight: 'bold',
    fontSize: 22,
    textAlign: 'center',
    color: '#59C09B',
  },
  activityImageCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc',
    marginTop: 30,
  },
  activityImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  titleActivity: {
    alignItems: 'center',
    marginVertical: 10,
  },
  titleQuestionSection: {
    alignItems: 'center',
    marginVertical: 10,
  },
  titleQuestion: {
    fontSize: 18,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    minHeight: 120,
    textAlignVertical: 'top',
  },
});
