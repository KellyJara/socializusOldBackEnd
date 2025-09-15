import { StyleSheet } from 'react-native';
import { Dimensions } from 'react-native';

export default StyleSheet.create({
        mainContainer: {
                overflow: "hidden",
                paddingVertical: 15,
                position: "relative",
                height: '100%',
                paddingHorizontal: 21,
        },
        conversationItem: {
                height: 97,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent:'flex-start',
                // backgroundColor: "red",
        },

        imageContainer: {
        },

        image: {
                width: 60,
                height: 60,
                marginRight: 10,
                borderRadius: 100,
        },

        textAndActionsSection : {
                height: "100%",
                marginRight: 0,
                paddingVertical: 20,
                borderColor: "#7E7E7E",
                borderBottomWidth: 0.5,
        },

        textSection: {
                position: "relative",
                width: Dimensions.get("window").width - 110,
        },
        name: {
                fontSize: 16,
                marginLeft: 10,
                fontWeight: 'bold',
                color: "black"
        },
        lastMessage: {
                fontSize: 14,
                color: 'black',
                marginLeft: 10
        },
        actionSection: {
                right: 5,
                top: "40%",
                position: "absolute",
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
        },

        arrow: {
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
        },

        rigthArrow: {
                transform: "translateY(20px)"
        },

        formattedDate:{
                fontWeight: "bold",
                color: "black"
        },

        notReadMessageIndicator: {
                width: 20,
                height: 20,
                marginTop: 10,
                color: "white",
                borderWidth: 0,
                borderRadius: 150,
                fontWeight: "bold",
                textAlign: "center",
                backgroundColor: "red",
        },

        floatingButtonAction: {
                width: 50,
                right: 10,
                height: 50,
                bottom: 10,
                padding: 30,
                borderRadius: 500,
                position: "absolute",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#59C09B",
        },

        unAvailableChatConatiner: {
                width: "100%",
                height: "100%",
                justifyContent: "center"
        },

        unAvailableChat: {
                fontSize: 17,
                fontWeight: "bold"
        }
});
