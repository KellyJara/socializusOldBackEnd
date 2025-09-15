import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from "react-native";

interface Styles {
    container: ViewStyle;
    containerRow: ViewStyle;
    containerCol: ViewStyle;
    imageProfile: ImageStyle;
    textName: TextStyle;
    descriptionAuthor: ViewStyle;
    Icon: ViewStyle;
    coOrganizersContainer: ViewStyle;
    textCoOrganizers: TextStyle;
    separator: ViewStyle;
    bubbleContainer: ViewStyle;
    bubbleText: TextStyle;
    onlineStatus:ViewStyle;
}

const styles = StyleSheet.create<Styles>({
    container: {
        flexDirection: 'column',
        width: '100%',
        height: 'auto',
        paddingHorizontal: 10,
    },
    containerRow: {
        flexDirection: 'row',
        height: 60,
        width: '100%',

    },
    containerCol: {
        flexDirection: 'column',
        height: 50,
        position: 'relative',
        justifyContent: 'space-around',
        left: 5,
    },
    imageProfile: {
        width: 91,
        height: 91,
        borderRadius: 45.5,
        position: 'relative',
        top: '-50%',
        left: '1%',
        borderWidth: 2,
        borderColor: 'white',
    },
    textName: {
        fontFamily: "Poppins, sans-serif",
        fontSize: 17,
        fontWeight: '700',
        lineHeight: 21,
        top: 10
    },
    descriptionAuthor: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '70%',
        marginLeft: 10,
    },
    Icon: {
        width: '50%',
        height: '100%',
        position: 'absolute',
        left: '65%',
    },
    coOrganizersContainer: {
        flexDirection: 'row',
        width: '100%',
        height: 'auto',
        paddingLeft: 10,
        marginVertical:'2%',
    },
    textCoOrganizers: {
        fontFamily: "Poppins, sans-serif",
        fontSize: 13,
        fontWeight: '500',
        lineHeight: 19.5,
        marginLeft: 5,
    },
    separator: {
        width: '100%',
        height: 1,
        backgroundColor: '#9D9D9D',
        borderRadius: 1,
        marginVertical: 5,
        opacity: 0.5
    },
    bubbleContainer: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    },
    bubbleText: {
    position: 'absolute',
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    },
    onlineStatus: {
  position: 'absolute',
  bottom: 25,  
  right: -25,   
  zIndex: 2,
},

});

export default styles;
