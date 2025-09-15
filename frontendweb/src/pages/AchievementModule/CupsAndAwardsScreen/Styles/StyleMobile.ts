// 🇫🇷 Styles Web pour CupsAndAwardsScreen (FrameFigma050)
// 🇬🇧 Web Styles for CupsAndAwardsScreen (FrameFigma050)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#fff', // Or the background color of your page
  },
  // 🇫🇷 Conteneur principal
  // 🇬🇧 Main container
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 5,
  },

  titleText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  subtitleText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },

  sponsorCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0e0e0', // Light grey background as in image
    borderRadius: 8,
    paddingVertical: 3,
    paddingHorizontal: 15,
    marginBottom: 0,
  },
  sponsorCodeLabel: {
    fontSize: 12,
    color: '#555',
    marginRight: 5,
  },
  sponsorCodeValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 10,
  },
  copyIcon: {
    marginLeft: 10,
    //width: '40%',
    height: '90%',
    tintColor: '#555', // Adjust color as needed for your icon
  },

  medalsDisplayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  mainMedalContainer: {
    width: 150, // Adjust size as needed
    height: 150, // Adjust size as needed
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 0,
  },
  mainMedalImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  pointsText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 8,
  },
  wingsText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },

  sponsorshipInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%', // Adjust width as needed
    marginBottom: 8,
  },
  sponsorshipNumber: {
    fontSize: 12,
    fontWeight:'bold',
  },
  sponsorshipRemaining: {
    fontSize: 12,
    color: '#555',
    fontWeight:'bold',
  },

  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    marginBottom: 10,
  },
  inviteNowButton: {
    backgroundColor: '#4CAF50', // Green button
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inviteNowButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
 seeAllMedalsButton: {
    backgroundColor: '#f0f0f0', // Light grey button
    borderRadius: 10,
    height:30,
    width:160,
    alignItems:'center',
    justifyContent:'center',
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
    fontSize: 12,
  },

  historySuccessText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#555',
    marginBottom: 5,
    justifyContent:'center',
    alignItems:'center',
  },
  historySuccessLink: {
    fontSize: 12,
    color: '#007bff', // Blue link color
    marginBottom: 8,
  },

  levelProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 10,
    flexWrap: 'wrap', // Allow wrapping for smaller screens or more cards
  },
  levelCard: {
    width: '44%', // Roughly 1/4th width to fit four in a row
    aspectRatio: 1, // Keep aspect ratio for square cards
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
    margin: '1%', // Spacing between cards
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  lockedLevelCard: {
    opacity: 0.6, // Dim locked cards
  },
  levelCardImage: {
    width: 60, // Adjust size as needed
    height: 60, // Adjust size as needed
    resizeMode: 'contain',
  },
  levelCardTitle: {
    fontWeight: 'bold',
    fontSize: 14,
  },
    levelCardGold: {
    fontWeight: 'bold',
    color:'#d3be48ff',
    fontSize: 16,
  },
  levelCardRuby: {
    fontWeight: 'bold',
    color:'#a03f3fff',
    fontSize: 16,
  },
  levelCardEmerald: {
    color:'#2fd461ff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  levelCardDiamond: {
    color:'#66c1d8ff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  lockedLevelCardTitle: {
    color: '#777',
  },
  levelCardInfo: {
    fontSize: 12,
    textAlign: 'center',
  },
  lockedLevelCardInfo: {
    color: '#777',
  },
  levelCardDate: {
    fontSize: 10,
    color: '#666',
    marginTop: 5,
  },
  levelCardStatus: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4CAF50', // Green for unlocked status
  },
  lockedLevelCardStatus: {
    color: '#777', // Grey for locked status
  },


  howToContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: 8,
    paddingHorizontal: 10,
  },
  howToStep: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  howToStepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#000', // Black circle
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 30, // For vertical alignment
    marginBottom: 5,
  },
  howToStepText: {
    fontSize: 10,
    textAlign: 'center',
    color: '#333',
  },

  topSponsorsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  topSponsorsList: {
    width: '90%', // Adjust width as needed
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
    fontSize: 10,
    fontWeight: 'bold',
    color: '#555',
  },
  sponsorName: {
    flex: 1,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#007bff', // Blue for names
  },
  sponsorCount: {
    fontSize: 10,
    color: '#555',
  },

});

export default styles;