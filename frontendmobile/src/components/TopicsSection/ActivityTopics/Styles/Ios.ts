import { StyleSheet } from "react-native";

export default StyleSheet.create({
    activityIconContainer: {
        flexWrap: "wrap",
        backgroundColor: "#DDDDDD",
        borderRadius: 30,
        opacity: 0.5,
        marginTop: 15,
        // marginHorizontal: 0,
        flexDirection: "row",
        justifyContent: "center",
        paddingVertical: 20,
        shadowColor: '#000000', // Couleur de l'ombre
        shadowOffset: { width: 0, height: 4 }, // Décalage de l'ombre
        shadowOpacity: 0.25, // Opacité de l'ombre (40 en hexadécimal correspond à environ 0.25 en décimal)
        shadowRadius: 4, // Rayon de l'ombre
        elevation: 4, // Pour les ombres sous Android
            // marginHorizontal: -2.5
        // marginHorizontal:-20,
        color:'black'
    },
    activityCard: {
        marginHorizontal: 4,
        marginTop: 8,
        paddingTop: 10,
        borderRadius: 10,
        width: 80,
        height: 100,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: '#000000', // Couleur de l'ombre
        shadowOffset: { width: 0, height: 4 }, // Décalage de l'ombre
        shadowOpacity: 0.25, // Opacité de l'ombre (40 en hexadécimal correspond à environ 0.25 en décimal)
        shadowRadius: 4, // Rayon de l'ombre
        elevation: 4, // Pour les ombres sous Android
        },
    activityTitle: {
        marginBottom: 5,
        fontSize: 12.5,
        paddingTop: 10,

    },
    activityView: {
        position: "relative",
    },
});