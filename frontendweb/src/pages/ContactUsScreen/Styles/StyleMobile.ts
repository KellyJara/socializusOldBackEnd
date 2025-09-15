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
    text: {
        textAlign: 'center',
        fontSize: 17,
        fontWeight: '400',
        marginBottom: '8%',
        marginTop: '3%',
        marginHorizontal: 10,
    },
    iconContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
        marginBottom: 10,
    },
    iconWithCaption: {
        alignItems: 'center',
        marginBottom: 10,
        width: '33%',
    },
    Vectorstyle: {
        height: 50,
        width: 50,
    },
    iconCaption: {
        marginTop: 8,
        textAlign: 'center',
        fontWeight: 'bold',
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
        marginTop: 10,
    },
    titleContact: {
        flexDirection: 'row', // Assurez-vous que c'est une ligne pour l'icône et le texte
        alignItems: 'center', // Centre les éléments verticalement
        justifyContent: 'center', // Centre les éléments horizontalement
        paddingVertical: 10, // Espacement vertical
    },
    contactTitleText: {
        fontSize: 24, // Taille de police pour le titre
        fontWeight: 'bold', // Gras
        marginLeft: 10, // Espacement entre l'icône et le texte
        color: '#333', // Couleur du texte
    },
    // ----------------------------------------------------------------
});

export default styles;
