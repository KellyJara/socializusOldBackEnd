import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'nowrap',
        justifyContent: 'center',
        width: '75%',
        height: 50,
        marginTop: 10,
        padding: 10,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        borderWidth: 1.5,
        borderColor: '#9D9D9D',
    },
    joinTexts: {
        flexDirection: 'column',
        flexGrow: 8,
        alignItems: 'center'
    },
    icon: {
        fontSize: 24,
        flexGrow: 1
    }
})

export default styles;