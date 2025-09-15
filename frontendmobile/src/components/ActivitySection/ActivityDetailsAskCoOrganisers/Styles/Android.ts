// Fr  Styles de CreateActivityManageParticipationScreen(FrameFigma035A,FrameFigma035B)
// En  Styles of CreateActivityManageParticipationScreen(FrameFigma035A,FrameFigma035B)
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  contentContainer2: {
    marginVertical: 5, // 10/400
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  textbtn2: {
    width: '100%',
    fontSize: width * 0.036, 
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
    width: width * 0.06,
  },
  textCoor: {
    marginLeft: width * 0.03,
  },
  contentRowCoorg: {
    flexDirection: 'row',
    alignItems: 'center',
  }
});
