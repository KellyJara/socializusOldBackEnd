// 🇫🇷 Style de la modale d'accepation de la date
// 🇬🇧 Date acceptance modal style
import { StyleSheet, ViewStyle, TextStyle } from "react-native";

interface Styles {
    container: ViewStyle;
    NotificationsVectors: ViewStyle;
    modal: ViewStyle;
    close: ViewStyle;
    closeText: TextStyle;
    btnContainer: ViewStyle;
    buttonItem: ViewStyle;
    confirmButton: ViewStyle;
    cancelButton: ViewStyle;
    buttonText: TextStyle;
    modalTitle: TextStyle;
    innerContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 50,
        elevation: 10,
    },
    NotificationsVectors: {
        width: 30,
        height: 30,
    },
    modal: {
        width: 400,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        gap: 20,
        padding: 10,
        borderRadius: 10,
        // Using shadow properties instead of boxShadow for React Native
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    close: {
        alignSelf: 'flex-end',
    },
    closeText: {
        color: '#59C09B',
        fontSize: 20,
        fontWeight: 'bold',
    },
    btnContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        flexWrap: 'wrap',
    },
    buttonItem: {
        height: 110,
        // flexBasis: '30%'
    },
    confirmButton: {
        // Button CSS
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: 'rgb(89, 192, 155)',
        borderRadius: 10,
    },
    cancelButton: {
        // Button CSS
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: '#6f6f6f',
        borderRadius: 10,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: 'bold',
        marginRight: 5,
    },
    modalTitle: {
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
    },
    innerContainer: {
        alignItems: 'center',
        gap: 10,
    },
});

export default styles;
