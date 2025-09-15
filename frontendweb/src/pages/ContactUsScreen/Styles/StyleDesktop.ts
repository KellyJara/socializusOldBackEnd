import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    scrollViewContainer: {
        backgroundColor: 'white',
    },
    textViewContainer: {
        alignItems: 'center',
        padding: 20,
    },
    titleContact: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        marginVertical: 6,
        gap: 10, // Ajout d'un espace de 10px entre l'icône et le titre
    },
    contactTitleText: {
        fontSize: 30,
        fontWeight: '500', 
    },
    text: {
        textAlign: 'center',
        fontSize: 17,
        fontWeight: '400',
        marginBottom: '2%',
        marginTop: '2%',
        marginHorizontal: 10,
    },
    iconContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around', 
        marginTop: 20,
        marginBottom: 20,
    },
    iconWithCaption: {
        alignItems: 'center',
        marginBottom: 20, 
        width: '30%', 
    },
    Vectorstyle: {
        height: 65, 
        width: 65,
    },
    iconCaption: {
        marginTop: 8,
        textAlign: 'center',
        fontWeight: '500',
    },
    subtitle: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
    line: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    phoneNumber: {
        marginTop: 12,
    },
});

export default styles;