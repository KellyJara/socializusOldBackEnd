import { StyleSheet } from "react-native";


const styles = StyleSheet.create({

    container: {
        flex: 1,
        height: '100%',
    },
    top: {
        backgroundColor: 'white',
        width: '100%',
        height: 'auto',
    },
    image: {
        width: '100%',
        aspectRatio: 16 / 9,
        resizeMode:'stretch',
        backgroundColor: 'white'
    },
    heart: {
        alignSelf:'flex-end',
        position:'absolute',
        margin:'5%',
        padding:'2%',
        top:'11%'
    },
    middle: {
        backgroundColor: 'white',
        width: '100%',
        alignItems: 'center',
        paddingVertical: '5%',
        maxHeight: '30%',
    },
    bottom: {
        // backgroundColor: 'white',
        // width: '100%',
        // position: 'relative',
        // padding:5,
        // bottom: 0,
        // paddingVertical: 20,
    },
});

export default styles;
