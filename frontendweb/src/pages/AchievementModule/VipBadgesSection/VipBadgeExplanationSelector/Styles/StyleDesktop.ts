// 🇫🇷 Styles Web pour CupsAndAwardsScreen (FrameFigma050)
// 🇬🇧 Web Styles for CupsAndAwardsScreen (FrameFigma050)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    paddingTop: 0,
    backgroundColor: '#fff', 
  },
  // 🇫🇷 Conteneur principal
  // 🇬🇧 Main container
  container: {
    flex: 1,
    alignItems: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
  },
  drawerContainer: {
    width: '20%',
    backgroundColor: '#f0f0f0',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  rightContentContainer: {
    width: '80%', // ou flex: 1
    flexDirection: 'column',
    padding: 5,
    backgroundColor: '#fff',
  },
  titleText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    //marginBottom: 2,
    marginTop : 0,
  },
  subtitleText: {
    fontSize: 22,
    //color: '#333',
    fontWeight:'600',
    textAlign: 'center',
    marginBottom: 10,
  },

  sponsorCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0e0e0', // Light grey background as in image
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 15,
    //marginBottom: 10,
  },
  sponsorCodeLabel: {
    fontSize: 18,
    fontWeight:'bold',
    //color: '#555',
    marginRight: 5,
  },
  sponsorCodeValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 10,
  },
  copyIcon: {
    width: 20,
    height: 20,
    tintColor: '#555', // Adjust color as needed for your icon
  },

  medalsDisplayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 0,
    //marginBottom: 15,
  },
  arrowIcon: {
    width: 24,
    height: 24,
    tintColor: '#ccc', // Light grey for arrows
    //marginHorizontal: 15,
  },
  mainMedalContainer: {
    width: 190, // Adjust size as needed
    height: 190, // Adjust size as needed
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainMedalImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  pointsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#636463ff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3,
    paddingHorizontal: 3,
  },
  wingsText: {
    fontSize: 20,
    fontWeight:'bold',
    //color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },

  sponsorshipInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '70%', // Adjust width as needed
    marginBottom: 15,
  },
  sponsorshipNumber: {
    fontSize: 14,
    fontWeight : '500',
    marginRight:10,
    //color: '#555',
  },
  sponsorshipRemaining: {
    fontSize: 14,
    marginLeft:10,
    fontWeight : '500',
    color: '#555',
  },

  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '50%',
    marginBottom: 10,
  },
  inviteNowButton: {
    alignItems:'center',
    justifyContent:'center',
    backgroundColor: '#4CAF50', // Green button
    borderRadius: 10,
    paddingVertical: 12,
    height:30,
    width:200,
    paddingHorizontal: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginRight:10,
  },
  inviteNowButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  seeAllMedalsButton: {
    backgroundColor: '#f0f0f0', // Light grey button
    borderRadius: 10,
    paddingVertical: 6,
    height:30,
    width:220,
    alignItems:'center',
    justifyContent:'center',
    paddingHorizontal: 15,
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
    fontSize: 16,
  },

  historySuccessText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
    fontWeight:'500',
  },
  historySuccessLink: {
    fontSize: 14,
    
    fontWeight:'500',
    color: '#46e098ff', 
    //textDecorationLine: 'underline',
    marginBottom: 10,
  },

  levelProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    flexWrap: 'wrap', // Allow wrapping for smaller screens or more cards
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
});

export default styles;