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
        top: '50%',
        left: '50%',
        transform: [{ translateX: '-50%' }, { translateY: '50%' }],
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        justifyContent: 'center',
        width: 400,
        padding: 30,
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    modalStepTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 5,
    },
    btnContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        gap: 10,
    },
    textAndButtonContainer: {
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'space-between',
        width: '100%'
    },
    lineTextIcon: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 10,
    },
    multipleButtonContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10
    },
})

export default styles;