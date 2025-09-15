import {StyleSheet} from 'react-native';

export default StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor:'white',
        bottom:0,
        width:'100%',
        height: 70,
        alignSelf:'center',
        justifyContent: 'space-around',
        alignItems:'center',
      },
      buttonContainer: {
        flex:1,
        height:'70%',
        marginHorizontal:'3%',
        backgroundColor: '#59C09B',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent:'center',
        shadowColor: 'black', // Couleur de l'ombre
        shadowOffset: { width: 0, height: 2 }, // Décalages
        shadowOpacity: 1, // Opacité (pleine opacité)
        shadowRadius: 5, // Rayon de flou
      },
      buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
      },
});