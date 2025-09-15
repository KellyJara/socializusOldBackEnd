// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {

  },
  content: {
    width:'65%',
    alignItems:'center',
    alignSelf:'center',
  },
  textTitleOne: {
    marginTop: '2%',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
  },
  questionContainer: {
    flexDirection: 'row',
    width: '90%',
    height:'10%',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical:'2%',
  },
  leftButton: {
    borderWidth: 1,
    width: '70%',
    height:'70%',
    borderTopLeftRadius:20,
    borderBottomLeftRadius: 20,
    justifyContent:'center',
  },
  rightButton: {
    borderWidth: 1,
    width: '70%',
    height:'70%',
    borderTopRightRadius:20,
    borderBottomRightRadius: 20,
    justifyContent:'center',
  },
  activeQuestion: {
    backgroundColor: '#59C09B',
  },
  textQuestion: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
  },
  titleA: {
    fontSize: 18,
    marginBottom:'2%',
  },
  dateContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical:'5%',
  },
  switchBtn: {
    width: '100%',
    marginVertical: '4%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  textbtn: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  
});
