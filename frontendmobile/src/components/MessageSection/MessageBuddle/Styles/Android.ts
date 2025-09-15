import {Dimensions, Platform, StyleSheet} from "react-native";

export default StyleSheet.create({
    timestamp: {
        fontSize: 12,
        color: 'white',
        textAlign: 'right'
    },

    dateCenter: {
        textAlign: 'center',
        paddingBottom: 15
    },


    nameMale: {
        color: '#001AFF',
    },


    nameFemale: {
        color: '#FF13CB',
    },


    messageContainerFemale: {
        position: "relative",
        backgroundColor: '#BA4EA2',
    },


    messageContainerMale: {
        position: "relative",
        backgroundColor: '#4A84DD',
    },

    messagesSpace: {
        width: '100%',
        // flex: 1,
        alignContent: 'space-between',
    },
    messageContainerLeft: {
        padding: 15,
        paddingLeft: 25,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },

    
    messageContainerLeft2: {
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'flex-end',

    },

    movingButtonsContainer: {
        gap: 5,
        height: 15,
        width: 39,
        alignItems: "center",
        flexDirection: 'row',
        justifyContent: "center",
        padding: 5,
        borderRadius: 50,
    },

    movingButtons: {
        height: 6,
        width: 6,
        borderRadius: 150,
        backgroundColor: "white",
    },

    firstMovingButtons: {},
    middleMovingButtons: {},
    lastMovingButtons: {},

    contentLeftContainer:{
        justifyContent: 'flex-start',
    },

    userImage: {
        height: 40,
        width: 40,
        borderRadius: 150,
    },

    messageTextContainerLeft: {
        left: -13,
        padding: 10,
        borderRadius: 15,
        backgroundColor: '#f0f0f0',
        maxWidth: Dimensions.get('screen').width - 200,
    },

    messageContainerRight: {
        padding: 15,
        paddingRight: 25,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'flex-end'
    },



    messageTextContainerRight: {
        right: -13,
        padding: 10,
        borderRadius: 15,
        paddingRight: 30,
        paddingBottom: 35,
        position: 'relative',
        backgroundColor: '#57B355',
        width: Platform.OS === "android" ? (2/3) * (Dimensions.get("window").width) : 250,
    },
    


    messageContent: {
        fontSize: 16,
        color: 'white',
    },

    ContainerRightBottomElementConatiner: {
        right:10,
        bottom:10,
        position: 'absolute',
        flexDirection: 'row',
    },

    viewIconContainer: {
        left:10,
        bottom:10,
        width: 20,
        height: 20,
        borderRadius: 120,
        position: 'absolute',
        backgroundColor: "white",
    },

    arrowDownRight: {
        width: 0,
        height: 0,
        borderStyle: 'solid',
        borderRightWidth: 20,
        borderBottomWidth: 10,
        borderBottomColor: '#57B355',
        borderRightColor: 'transparent',
        backgroundColor: 'transparent',
    },

    arrowDownLeft: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderRightWidth: 20,
        borderBottomWidth: 10,
        borderRightColor: 'transparent',
        transform: [{ rotateX: '180deg' }, { rotateZ: '180deg' }],//same que right, jueste ajouté cette ligne
    },

    arrowDownLeftMale: {
        borderBottomColor: '#4A84DD',
    },
    
    arrowDownLeftFemale: {
        borderBottomColor: '#BA4EA2',
    },


    message: {
        marginVertical: 5,
    },
})
