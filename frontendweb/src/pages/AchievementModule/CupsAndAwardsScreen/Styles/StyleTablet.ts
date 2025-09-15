// 🇫🇷 Styles Tablette pour CupsAndAwardsScreen (FrameFigma050)
// 🇬🇧 Tablet Styles for CupsAndAwardsScreen (FrameFigma050)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    paddingTop: 0,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingRight: 25, // Un peu plus de padding sur les côtés que le mobile
    paddingLeft: 25,
    paddingTop: 5, // Légèrement plus d'espace en haut
  },

  titleText: {
    fontSize: 26, // Plus grand que mobile, plus petit que desktop
    fontWeight: '700',
    color: '#000',
    marginTop: 0,
  },
  subtitleText: {
    fontSize: 24, // Idem
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10, // Un peu plus de marge
  },

  sponsorCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 10, // Légèrement plus grand
    paddingVertical: 6, // Plus de padding
    paddingHorizontal: 15, // Plus de padding
    marginBottom: 0,
  },
  sponsorCodeLabel: {
    fontSize: 18, // Plus grand
    fontWeight: 'bold',
    marginRight: 8,
  },
  sponsorCodeValue: {
    fontSize: 24, // Plus grand
    fontWeight: 'bold',
    color: '#000',
    marginRight: 15,
  },
  copyIcon: {
    width: 25, // Plus grande
    height: 25, // Plus grande
    tintColor: '#555',
  },

  medalsDisplayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10, // Un peu plus de marge
    marginBottom: 10,
  },
  mainMedalContainer: {
    width: 190, // Médaille principale plus grande
    height: 190,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainMedalImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  pointsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
  },
  wingsText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },

  sponsorshipInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%', // Peut être un peu plus large que mobile
    marginBottom: 15,
  },
  sponsorshipNumber: {
    fontSize: 13, // Plus grand
    marginRight: 12,
    fontWeight: 'bold',
  },
  sponsorshipRemaining: {
    fontSize: 13, // Plus grand
    marginLeft: 12,
    fontWeight: 'bold',
    color: '#333',
  },

  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '70%', // S'étale un peu plus
    marginBottom: 10,
  },
  inviteNowButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 30, // Rayon plus grand
    paddingVertical: 15, // Padding plus grand
    paddingHorizontal: 35, // Padding plus grand
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 }, // Ombre plus prononcée
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  inviteNowButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14, // Texte plus grand
  },
 seeAllMedalsButton: {
    backgroundColor: '#f0f0f0', // Light grey button
    borderRadius: 10,
    paddingVertical: 6,
    height:30,
    width:198,
    alignItems:'center',
    justifyContent:'center',
    paddingHorizontal:8,
    borderWidth: 1,
    borderColor: 'black',
    marginLeft:10,
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  seeAllMedalsButtonText: {
    //color: '#333',
    fontWeight: 'bold',
    fontSize: 15,
  },
  historySuccessText: {
    fontSize: 12,
    color: '#555',
    marginBottom: 8,
    fontWeight: '500',
  },
  historySuccessLink: {
    fontSize: 12,
    fontWeight: '500',
    color: '#46e098ff',
    marginBottom: 10,
  },

  levelProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 10,
    flexWrap: 'wrap', // Très important pour l'adaptabilité
    paddingHorizontal: 10, // Pour éviter que les cartes ne touchent les bords
  },

  // Styles pour LevelCard - Adaptés pour la tablette
  levelCard: {
    width: '45%', // Deux cartes par ligne pour la tablette (environ 45% pour laisser de l'espace)
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 12, // Rayon légèrement plus grand
    borderWidth: 2,
    borderColor: '#ddd',
    padding: 15, // Padding plus grand
    alignItems: 'center',
    justifyContent: 'center',
    margin: '2.5%', // Permet un espacement entre les cartes
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, // Ombre légère
    shadowRadius: 3,
    elevation: 3,
  },
  lockedLevelCard: {
    opacity: 0.5, // Moins opaque que desktop
  },
  levelCardImage: {
    width: 70, // Image plus grande
    height: 70,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  levelCardGold: {
    fontWeight: 'bold',
    color: '#d3be48ff',
    fontSize: 18, // Plus grand
  },
  levelCardRuby: {
    fontWeight: 'bold',
    color: '#a03f3fff',
    fontSize: 18,
  },
  levelCardEmerald: {
    color: '#2fd461ff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  levelCardDiamond: {
    color: '#66c1d8ff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  levelCardTitle: {
    fontWeight: 'bold',
    fontSize: 16, // Plus grand
    marginBottom: 5,
  },
  lockedLevelCardTitle: {
    color: '#777',
  },
  levelCardInfo: {
    fontSize: 14, // Plus grand
    textAlign: 'center',
  },
  lockedLevelCardInfo: {
    color: '#777',
  },
  levelCardDate: {
    fontSize: 12, // Plus grand
    color: '#666',
    marginTop: 8,
  },
  levelCardStatus: {
    fontSize: 12, // Plus grand
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  lockedLevelCardStatus: {
    color: '#777',
  },

   howToContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    width: '100%',
    //paddingHorizontal: 5,
  },
  howToStep: {
    flex: 1,
    alignItems: 'center',
    flexDirection:'row',
    marginHorizontal: 5,
  },
  howToStepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#000', // Black circle
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 30, // For vertical alignment
    marginBottom: 5,
    marginRight: 5,
  },
  howToStepText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
  topSponsorsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  topSponsorsList: {
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between',
    width: '90%', 
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  sponsorColumn: {
    width: '24%', 
    paddingHorizontal: 5,
    marginBottom: 10, 
  },
  sponsorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sponsorRank: {
    width: 30,
    fontSize: 14,
    fontWeight: 'bold',
    //color: '#555',
  },
  sponsorName: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007bff', // Blue for names
  },
  sponsorCount: {
    fontSize: 14,
    //color: '#555',
  },

  // Tu peux garder les styles génériques ou non utilisés si tu en as besoin ailleurs
  // ou si tu préfères les centraliser. Je les ai retirés pour la clarté de ce fichier.
});

export default styles;