//TODO à adapter selon l'OS : 
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: "row",
        paddingBottom: 10
    },
    buttonNav: {
        flex: 1,
        flexDirection: "row",
        borderLeftColor: "white",
        justifyContent: "center",
        alignItems: "center",
        height: 50,
    },
    titleText: {
        //fontSize: '20%',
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
});


export default styles;