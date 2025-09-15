import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    modal: {
    },

    container: {
        flex: 1,
        width: 412,
        position: 'relative',
        backgroundColor: 'rgba(0,0,0,0.5)'
    },

    closeIcon:{
        top: 10,
        left: 5,
        width: 40,
        height: 40,
        position: 'absolute',
    },

    section: {
    },

    userCard: {
        gap: 20,
        height: 70,
        padding: 5,
        marginLeft: 10,
        position: 'relative',
        alignItems: "center",
        flexDirection: 'row',
        justifyContent: 'flex-start',
    },

    userImage: {
        width: 60,
        height: 60,
        borderWidth: 0,
        borderRadius: 150,
    },

    userName:{
        fontSize: 18,
        marginLeft: 10,
        color: "white",
        fontWeight: 'bold',
    },

    checkIconContainer: {
        right: 10,
        bottom: 10,
        position: "absolute",
    },

})

export default styles