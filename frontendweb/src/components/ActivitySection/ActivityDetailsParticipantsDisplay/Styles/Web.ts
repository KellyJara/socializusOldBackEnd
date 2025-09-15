// Fr Cette page est le style parent de l'affichage des cartes de participant a une acitivté. (FrameFigma044)
//  Gb This page is the parent style for the display of participant cards in an activity. (FrameFigma044)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    titleAttendees: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        width: '100%',
        height: 50,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
        backgroundColor: '#59C09B',
        // backgroundColor: '#FFFFFF',
    },
    arrowDown: {
        width: 30,
        height: 30,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 10,
    },
});

export default styles;