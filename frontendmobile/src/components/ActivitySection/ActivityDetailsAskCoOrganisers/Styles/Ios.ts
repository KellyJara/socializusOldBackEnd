// Fr  Styles de CreateActivityManageParticipationScreen(FrameFigma035A,FrameFigma035B)
// En  Styles of CreateActivityManageParticipationScreen(FrameFigma035A,FrameFigma035B)
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  contentContainer2: {
    marginVertical: 10, // 10/400
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
  },
  textbtn2: {
    alignSelf:'flex-start',
    fontSize: width * 0.042, // 18/400
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontWeight: 'bold',    
  },
  icon: {},
  textCoor: {},
  contentRowCoorg: {}
});
