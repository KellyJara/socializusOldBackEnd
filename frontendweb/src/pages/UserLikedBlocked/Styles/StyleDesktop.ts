import { StyleSheet } from 'react-native';

const StylesWeb = StyleSheet.create({
    container: {
        flex: 1,
        //backgroundColor: '#ffffffff', // Couleur de fond similaire à l'image
        padding: 5,
        alignItems: 'center', // Centrer le contenu horizontalement
        marginBottom: 30,
    },
    mainTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000000ff',
        marginBottom: 8,
    },
    mainSubtitle: {
        fontSize: 20,
        fontWeight:'500',
        color: '#797979c2',
        marginBottom: 20,

    },
    columnsContainer: {
        flexDirection: 'row',
        width: '100%', // Prend toute la largeur disponible
        maxWidth: 1000, // Limite la largeur maximale comme dans l'image
        justifyContent: 'space-around', // Distribue l'espace entre les colonnes
    },
    column: {
        flex: 1, // Chaque colonne prendra la moitié de l'espace disponible
        marginHorizontal: 10, // Petite marge entre les colonnes
        // Pas de background ici, car les cartes individuelles auront leur propre fond
    },
    columnTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000ff',
        marginBottom: 5,
    },
    columnSubtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    scrollViewContent: {
        // Cela permet au ScrollView de prendre l'espace restant dans la colonne
        //flexGrow: 1, // Permet au contenu de s'étendre
        //maxHeight: 500, // Limitez la hauteur pour que le scrollbar apparaisse
    },
    userCard: {
        width:'80%',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff', // Fond blanc pour les cartes par défaut
        borderRadius: 30, // Bordures très arrondies
        borderWidth:1,
        paddingVertical: 10,
        paddingHorizontal: 15,
        marginBottom: 15,
        borderColor:'black',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 3, // Pour Android
    },
    blockedUserCard: {
        width:'80%',
        borderColor:'#a14437ff',
        backgroundColor: '#e47878ff', // Un rose très pâle pour les cartes bloquées
        // Ici, vous pourriez ajouter un style pour l'icône de blocage si vous l'implémentez
    },
    userAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20, // Moitié de la largeur/hauteur pour un cercle parfait
        marginRight: 15,
        backgroundColor: '#eee', // Fond par défaut pour les avatars
    },
    username: {
        flexGrow: 1, // Permet au nom d'utilisateur de prendre l'espace restant
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    actionButtonRemoved: {
        backgroundColor: '#f2f2f2', // Gris clair pour "Removed"
        borderRadius: 20,
        paddingVertical: 15,
        paddingHorizontal: 15,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    buttonTextRemoved: {
        color: '#000000ff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    actionButtonUnblock: {
        backgroundColor: '#ffffffff', 
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 15,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    buttonTextUnblock: {
        color: '#000000ff',
        fontSize: 14,
        fontWeight: 'bold',
    },
});

export default StylesWeb;