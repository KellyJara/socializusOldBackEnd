//Fr styles de BecomeCoOrganiser (FrameFigma041) (FrameFigma041p1) (FrameFigma041p2) (FrameFigma041p3) (FrameFigma041p4) (FrameFigma041pC)
//En styles of BecomeCoOrganiser (FrameFigma041) (FrameFigma041p1) (FrameFigma041p2) (FrameFigma041p3) (FrameFigma041p4) (FrameFigma041pC)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative'
    },
    innerContainer: {
        position: 'absolute',
        top: 200,
        left: 5,
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: 400,
        padding: 30,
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
        backgroundColor: '#F0F0F0',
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
        backgroundColor: '#F0F0F0',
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