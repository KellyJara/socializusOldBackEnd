import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative'
    },
    innerContainer: {
        position: 'absolute',
        top: 180,
        left: '50%',
        transform: [{ translateX: '-50%' }, { translateY: '50%' }],
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: 400,
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        gap: 10,
    },
    modalTop: {
        width: '100%',
        height: 50,
        backgroundColor: '#59C09B',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalClose: {
        width: '100%',
        height: 50,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderColor: '#B9B9B9',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalTopText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    }
})

export default styles;