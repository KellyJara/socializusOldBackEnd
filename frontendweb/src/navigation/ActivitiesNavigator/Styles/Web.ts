import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonNav: {
        flex: 1,
        borderRightColor: "white",
        justifyContent: "center",
        height: 50,
    },
    titleText: {
        fontSize: 18,
        fontWeight: "bold",
        textAlign: "center",
    },
    fab: {
        position: 'absolute',
        bottom: 50,
        left: 20,
        backgroundColor: 'white',
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 10,
    },
    plus: {
        fontSize: 50,
        color: '#59C09B',
        lineHeight: 56,
    },

     navbar: {
    height: 50,
    backgroundColor: '#808080', 
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 15,
    marginLeft: -2,
  
  },
    title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
    screenContainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
     tabBar: {
    flexDirection: "row",
    backgroundColor: "#59C09B",
    marginTop: 20,
    borderRadius: 10,
    marginLeft: 10,
    marginRight: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#59C09B",
  },
   tabBarButtonContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
   separator: {
    width: 1,
    height: "100%",
    backgroundColor: "#59C09B",
  },
   button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
    buttonSelected: {
    backgroundColor: "#59C09B",
  },
    buttonUnselected: {
    backgroundColor: "white",
  },
   activeLabel: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
   inactiveLabel: {
    color: "#59C09B",
    fontSize: 12,
    fontWeight: "bold",
  },
    loader: {
    marginTop: 30,
  },
    noActivitiesText: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
  },
  scrollContent: {
    paddingBottom: 20,
  },
     DisplayDate:{
    marginTop:'2%',
    marginLeft:'2%',
    backgroundColor:'#ECEBEB',
    height:'10%',
    width:'15%',
    textAlign :'center',
    borderRadius: 10,
    fontFamily :'Poppins, sans-serif',
    fontWeight: 'bold'
    }, 

});