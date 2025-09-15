//Fr Styles de Modal (FrameFigma041, FrameFigma042) (FrameFigma044) (FrameFigma037A) (FrameFigma038A, FrameFigma038B) (FrameFigma039)
//En Styles of Modal (FrameFigma041, FrameFigma042) (FrameFigma044) (FrameFigma037A) (FrameFigma038A, FrameFigma038B) (FrameFigma039)

import { StyleSheet, ViewStyle, TextStyle } from "react-native";

interface Styles {
    container: ViewStyle;
    modal: ViewStyle;
    close: ViewStyle;
    actionButton: ViewStyle;
    buttonText: TextStyle;
}

const styles = StyleSheet.create<Styles>({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        elevation: 2,
        backgroundColor: '#ffffffcc'
    },
    modal: {
        // width: 400,
        // justifyContent: 'center',
        // alignItems: 'center',
        // backgroundColor: 'white',
        // gap: 20,
        // padding: 10,
        // borderRadius: 10,
        // boxShadow property is not supported in react-native's ViewStyle
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: 4 },
        // shadowOpacity: 0.2,
        // shadowRadius: 8,
        // paddingBottom: 50,
        borderWidth: 2,
        borderColor: 'red'
    },
    close: {
        alignSelf: 'flex-end',
    },
    actionButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        //color property is not supported in react-native's ViewStyle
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
});

export default styles;
