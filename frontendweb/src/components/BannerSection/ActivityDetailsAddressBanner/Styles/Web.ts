import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: 'auto',
        padding: 10,
        backgroundColor: 'darkgray',
        marginBottom: '5%',
    },
    adressContainer:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: 50,
        gap: 10,
    },
    buttonContainer:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        backgroundColor: 'white',
        padding: 10,
        borderRadius: 25,
    },
    locationContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    locationText: {
        fontSize: 14,
        fontWeight: '700',
        color: 'white',
        textAlign:'center',
        width: '100%',
    },
    iconContainer: {
        backgroundColor: '#5691FF',
        borderRadius: 50,
        padding: 10,
        marginRight: 10,
    },
    pinIconContainer: {
        width: 30,
    }
});

export default styles;