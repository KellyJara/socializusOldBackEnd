import { StyleSheet } from "react-native";

export default StyleSheet.create({

    headerStyle:{
        height:70,
        backgroundColor: "#59C09B",
        zIndex: 100,
    },

    customizedHeader: {
        gap: 5,
        flexDirection: 'row',
        alignItems: 'center'
    },

    image: {
        width: 60,
        height: 60,
        marginRight: 10,
        borderRadius: 100,
    },

    receiverName:{
        fontSize: 25,
        color: 'white',
        fontWeight: "bold",
    },

    main: {
        height: "100%",
    },

    messagesContainer:{
        flex: 1,
        position: "relative",
        paddingHorizontal: 5,
        backgroundColor: "white",
    },

    scrollMessagesSection: {
        gap: 10,
        padding: 0,
        flexDirection: "column",
    },

    scrollViewContentContainer: {
        flexGrow: 1
    },


    messageDateContainer: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor:"black"
    },

    messageDateText:{
        width: 120,
        fontSize:17,
        color: "white",
        borderRadius:10,
        paddingVertical:4,
        marginHorizontal: 20,
        paddingHorizontal: 10,
        justifyContent: "center",
    },

    messageCard: {

    },

    buddleMessageLeading:{
        width: 50,
        height: 50,
        borderRadius: 200,
    },

    footer: {
        bottom: 20,
        left: '0%',
        width: '100%',
        display: 'flex',
        flexWrap: 'nowrap',
        flexDirection: 'row',
        position: "absolute",
        alignContent: "center",
        justifyContent: 'center',
        backgroundColor: "white"
    },

    footerSend: {
        marginLeft: 10,
    },

    footerInput: {
        padding: 10,
        width: '80%',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 50,
        backgroundColor: '#EDEDEE',
    },

})