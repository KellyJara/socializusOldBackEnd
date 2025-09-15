// Fr  Styles de EditActivityHelpForOrganizersScreen(FrameFigma038A,FrameFigma038B)
// En  Styles of EditActivityHelpForOrganizersScreen(FrameFigma038A,FrameFigma038B)
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex:1,
    alignItems:'center',
    marginTop:20,
  },
  contentContainer: {
    paddingHorizontal: "3%",
    marginVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    width:420,
  },
  textbtn: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  twoSliders: {
    gap: 5,
    marginVertical: 10,
  },
  sliderText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  btnContainer: {
    width: '100%',
    alignContent: 'center',
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginVertical: 10,
    gap: 2,
  },
  flagWrapper: {
    width: '21%',
    height: 40,
    backgroundColor: '#FFFFFF', // Default background color
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#59C09B',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  flagWrapperSelected: {
    backgroundColor: '#59C09B', // Background color when selected
  },
});
