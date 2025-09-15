import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 30,
  },
  socialContainer: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  socialWrapper: {
    flex:1,
    height:120,
    marginHorizontal:10,
    backgroundColor: '#EEEEEE',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    elevation:3,
  },
  social: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    paddingBottom: 15,
  },
  logo: {
    width: 135,
    height: 135,
  },
  containerTxt: {
   textTransform: 'uppercase',
   fontFamily: 'Poppins',
   fontSize: 16,
   fontWeight: '500',
   color: '#000000',
   textAlign: 'center',
   lineHeight: 24,
 },
SettingsIcon: {
  alignSelf: 'center',
  marginBottom: 5,
  width: 48,
  height: 48,
},
});

export default styles;
