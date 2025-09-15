import { StyleSheet } from "react-native";

export default StyleSheet.create({

container: {
  flex: 1,
  backgroundColor: 'white',
},

logo: {
  alignItems: "center",
  marginTop: '8%',
},

titleContainer: {
  alignItems: 'center',
  marginTop: '8%',
  marginLeft:'2%',
  marginRight:'2%',
},

title:{
  fontSize: 22,
  textAlign: 'center',
  fontWeight: "bold",
},

inviteCodeContainer: {
  height: 50,
  padding: 10,
  marginTop: '5%',
},

inviteTxt: {
  fontSize: 18,
  textAlign: 'center',
},

inviteCode:{
  marginTop: '5%',
  color:'#59C09B',
  fontSize: 25,
  fontWeight: "bold",
  textAlign: 'center',
  height:40,
},
    ShareContainer:{
      backgroundColor: '#F8F8F8',
      height:'100%',
      marginTop: '5%',
    },

  ButtonContainer:{
     
      marginTop:'10%',
      alignItems: 'center',
  },

  shareButton: {
  borderColor: '#434343',
  borderWidth: 1,
  padding: 20,
  marginTop:'5%',
  borderRadius: 8,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent:'space-between',
  backgroundColor: '#fff',
  width:'75%',
  height:'10%',
},
shareText: {
  fontSize: 20,
  color: '#000',
  height:25,
},
});
