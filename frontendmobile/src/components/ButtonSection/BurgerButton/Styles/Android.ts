import {StyleSheet, TextStyle, ViewStyle} from 'react-native';


export default StyleSheet.create({
    burgerButton: {
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        padding: 10,
    } as ViewStyle,
    line: {
        height: 2,
        width: 35,
        backgroundColor: 'white',
        marginVertical: 2,
    } as ViewStyle,
    menuBtn: {
        alignItems: 'center',
        marginTop: 5,
    } as ViewStyle,
    menuText: {
        fontSize: 13,
        color: 'white',
    } as TextStyle,
});