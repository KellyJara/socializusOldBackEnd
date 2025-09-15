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
flexDirection: 'row',
alignItems: 'center',
marginTop: '8%',
marginLeft:'2%',
marginRight:'2%',
    },

IconCount: {
    height: 30,
    width: 30,
    backgroundColor: 'orange',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

countTxt: {
 color: 'white',
  fontSize: 16,
  fontWeight: "bold",
},

title:{
  fontSize: 20,
  textAlign: 'center',
},

inviteCodeContainer: {
  backgroundColor: '#f0f0f0',
  height: 65,
  marginTop: '5%',
  padding: 10,
},
inviteTxt: {
  fontSize: 18,
},
inviteCode:{
  color:'#59C09B',
   fontSize: 20,
  fontWeight: "bold",
  alignSelf: 'center',
},

shareWayText: {
  marginTop: '8%',
  fontSize: 20,
  fontWeight: 'bold',
  textAlign: 'center',
  color: 'orange',
},

socialGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      width: '100%',
      marginTop: '8%',
    },

    socialButton: {
      width: '30%',
      alignItems: 'center',
      margin: 5,
      padding: 15,
      backgroundColor: '#f9f9f9',
      borderRadius: 10,
    },
    iconContainer: {
      marginBottom: 8,
    },

    ShareContainer:{

    },

    ButtonContainer:{
        paddingHorizontal: 30,
    },

    shareButton: {
  borderColor: '#ddd',
  borderWidth: 1,
  padding: 12,
  borderRadius: 10,
  marginVertical: 5,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#fff',
},
shareText: {
  fontSize: 16,
  color: '#000',
},
});
