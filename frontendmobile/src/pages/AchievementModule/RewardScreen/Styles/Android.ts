// Fr  Styles Android RewardScreen( FrameFigma054 )
// En   Android Styles Reward( FrameFigma054 )
import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
// FR : Définir un conteneur flexible qui occupe tout l'espace disponible
// EN : Define a flexible container that takes up all available space
  container: {
    flex: 1,
  },

  // Fr: Style TextBox mode "Gold" activé (On)  
  // En: TextBox style for "Gold" mode enabled (On)
  TextBoxGoldOn: {
    color: '#FFD700',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // Fr: Style TextBox mode "Gold" désactivé (Off)  
  // En: TextBox style for "Gold" mode disabled (Off)
  TextBoxGoldOff: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // Fr: Style TextBox mode "Ruby" activé (On)  
  // En: TextBox style for "Ruby" mode enabled (On)
  TextBoxRubyOn: {
    color: '#E84857',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
   
  },

  // Fr: Style TextBox mode "Ruby" désactivé (Off)  
  // En: TextBox style for "Ruby" mode disabled (Off)
  TextBoxRubyOff: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // Fr: Style TextBox mode "Emerald" activé (On)  
  // En: TextBox style for "Emerald" mode enabled (On)
  TextBoxEmeraldOn: {
    color: '#42DB71',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // Fr: Style TextBox mode "Emerald" désactivé (Off)  
  // En: TextBox style for "Emerald" mode disabled (Off)
  TextBoxEmeraldOff: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
   
  },

  // Fr: Style TextBox mode "Diamond" activé (On)  
  // En: TextBox style for "Diamond" mode enabled (On)
  TextBoxDiamondOn: {
    color: '#7ACEFA',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  
  },

  // Fr: Style TextBox mode "Diamond" désactivé (Off)  
  // En: TextBox style for "Diamond" mode disabled (Off)
  TextBoxDiamondOff: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
    color: 'white',
    
  },

  // Fr: Style simple pour texte  
  // En: Simple text style
  text: {
    fontWeight: 'bold',
    alignItems: 'center',
    padding: 10,
    fontSize: 13,
  },

  // Fr: Style texte avec une taille plus grande  
  // En: Text style with larger font size
  Text: {
    fontWeight: 'bold',
    alignItems: 'center',
    top: 40,
    padding: 10,
    fontSize: 30,
    marginBottom: '6%',
    marginTop: '-5%',
  },

  // Fr: Style pour image avec taille spécifique  
  // En: Style for image with specific size
  img: {
    width: 130,
    height: 165,
    justifyContent: 'center',
  },
  
  // Fr: Style pour le texte des boutons (couleur or)  
  // En: Style for button text (gold color)
  buttonText: {
    color: '#FABE2C',
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: '-10%',
    fontSize: 15,
  },

  // Fr: Style pour une ligne horizontale contenant des onglets  
  // En: Style for a horizontal row containing tabs
  rowTab: {
    flexDirection: 'row',
    backgroundColor: '#888',
    borderRadius: 10,
    paddingLeft: 27,
  },

  // Fr: Style pour le texte dans les lignes d'onglets  
  // En: Style for text inside tab rows
  rowText: {
    alignItems: 'center',
    fontSize: 10,
    padding: 10,
  },

  // Fr: Style pour un séparateur horizontal vert  
  // En: Style for a green horizontal separator
  separatorE: {
    borderTopWidth: 2,
    borderTopColor: '#59C09B',
    width: '60%',
    marginTop: '2%',
  },
// FR : Conteneur alignant les éléments en ligne, centrés verticalement et alignés au début horizontalement
// EN : Container aligning items in a row, vertically centered and horizontally aligned to the start
  conteneurMemeberId: {
    flexDirection: 'row',      
    alignItems: 'center',       
    justifyContent: 'flex-start', 
  
  },
// FR : Conteneur de parrainage positionné relativement, centré avec dimensions fixes et une marge supérieure
// EN : Sponsorship container with relative positioning, centered content, fixed dimensions, and top margin
  conteneurSponsorship: {
    position: 'relative',
    width: 220,           
    height: 60,           
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10 ,
  },
 // FR : Texte de parrainage positionné absolument, en blanc, centré, avec taille et poids définis
// EN : Sponsorship text with absolute positioning, white color, centered alignment, and defined size and weight
  textSponsorShip: {
    position: 'absolute',
    color: 'white',        
    fontSize: 14,
    fontWeight: 'bold',
    width:600,
    textAlign:'center',
  },
// FR : Bouton d'invitation avec bordures arrondies, ombre portée, couleur de fond personnalisée et contenu centré
// EN : Invite button with rounded borders, shadow effect, custom background color, and centered content
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: 30, 
    width: 200, 
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    backgroundColor: '#59C09B',
    justifyContent: 'center',
    alignItems: 'center',
  },
// FR : Texte du bouton centré, en blanc, en gras et avec une taille de police définie
// EN : Button text centered, white, bold, and with a defined font size
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
// FR : Boîte avec disposition en ligne, contenu centré, fond gris, coins arrondis et dimensions définies
// EN : Box with row layout, centered content, gray background, rounded corners, and defined dimensions
  Box: {
    flexDirection: 'row',
    alignItems: 'center', 
    padding: 10,
    backgroundColor: '#b0b0b0',
    borderRadius: 5,
    width: '100%',
    marginTop: 10,
    height: 60,
  },
  // FR : Boîte pour numéro avec alignement à gauche, texte en gras, taille de police définie et marge à droite
// EN : Number box with left alignment, bold text, defined font size, and right margin
  NumberBox: {
    width: 20,
    textAlign: 'left',
    fontWeight: 'bold',
    fontSize: 16,
    marginRight: 10,
  },
  // FR : Zone de texte flexible avec taille de police, couleur noire et texte centré
// EN : Flexible text box with font size, black color, and centered text
  TextBox: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
  },
// FR : Table avec disposition en ligne, retour à la ligne automatique, espace entre les éléments, et marges verticales
// EN : Table with row layout, automatic wrapping, space between items, and vertical margins
  table: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10 ,
    marginBottom: 15 , 
  },
  // FR : Texte de bouton doré, centré, en position absolue, avec taille et poids de police définis, et largeur à 80%
// EN : Gold button text, centered, absolutely positioned, with defined font size and weight, and 80% width
  buttonTextGold: {
    textAlign: 'center',
    position: 'absolute',
    fontSize: 20,
    fontWeight: 'bold',
    top: 0,
    width:'80%',
    color: '#FFD700',
  },
  // FR : Texte de bouton rubis, centré, en position absolue, avec taille et poids de police définis, largeur à 80% et couleur rouge
// EN : Ruby button text, centered, absolutely positioned, with defined font size and weight, 80% width, and red color
  buttonTextRuby: {
    textAlign: 'center',
    position: 'absolute',
    fontSize: 20,
    fontWeight: 'bold',
    color: 'red',
    top: 0,
    width:'80%',
  },
  // FR : Texte de bouton émeraude, centré, en position absolue, avec taille et poids de police définis, largeur à 80% et couleur verte
// EN : Emerald button text, centered, absolutely positioned, with defined font size and weight, 80% width, and green color
  ButtonTextEmerald: {
    textAlign: 'center',
    position: 'absolute',
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
    width:'80%',
    top: 0,
  },
  // FR : Texte de bouton diamant, centré, en position absolue, avec taille et poids de police définis, largeur à 80% et couleur bleue
// EN : Diamond button text, centered, absolutely positioned, with defined font size and weight, 80% width, and blue color
  buttontextdiamond: {
    position: 'absolute',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
    top: 0,
    width:'80%',
  },
  // FR : Image de bouton avec dimensions fixes et légère marge supérieure
// EN : Button image with fixed dimensions and slight top margin
  buttonimg: {
    width: 120,
    height: 120,
    top:5,
  },
  // FR : Image de bouton diamant avec marge inférieure
// EN : Diamond button image with bottom margin
  buttonimgdiamond: {
    marginBottom: 5,
  },
  // FR : Texte de carte centré horizontalement avec largeur pleine
// EN : Card text centered horizontally with full width
  textCard: {
    textAlign: 'center',
    alignSelf: 'center',  
    width:'100%',
  },
  // FR : Boîte rubis activée avec marge inférieure, coins arrondis, bordure rouge solide et contenu centré en colonne
// EN : Ruby box active with bottom margin, rounded corners, solid red border, and centered column content
  boxRubyOn: {
    marginBottom: 10 ,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 3.5,
    borderColor: '#E84857',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
  // FR : Boîte rubis désactivée avec marge inférieure, coins arrondis, ombre portée, fond et bordure gris foncé, contenu centré en colonne
// EN : Ruby box inactive with bottom margin, rounded corners, shadow, dark gray background and border, centered column content
  boxRubyOff: {
    marginBottom: 10 ,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    backgroundColor: '#505050',
    borderWidth: 3.5,
    borderColor: '#505050',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
  // FR : Boîte diamant activée avec coins arrondis, bordure bleue claire solide et contenu centré en colonne
// EN : Diamond box active with rounded corners, solid light blue border, and centered column content
  boxDiamondOn: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 3.5,
    borderColor: '#7ACEFA',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
  // FR : Boîte diamant désactivée avec coins arrondis, ombre portée, fond et bordure gris foncé, contenu centré en colonne
// EN : Diamond box inactive with rounded corners, shadow, dark gray background and border, centered column content
  boxDiamondOff: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    backgroundColor: '#505050',
    borderWidth: 3.5,
    borderColor: '#505050',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
// FR : Bouton or activé avec marge inférieure, coins arrondis, bordure jaune solide et contenu centré en colonne
// EN : Gold button active with bottom margin, rounded corners, solid yellow border, and centered column content
  buttonGoldOn: {
    marginBottom: 10 ,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 3.5,
    borderColor: '#FABE2C',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
  // FR : Bouton or désactivé avec marge inférieure, coins arrondis, ombre portée, fond et bordure gris foncé, contenu centré en colonne
// EN : Gold button inactive with bottom margin, rounded corners, shadow, dark gray background and border, centered column content
  buttonGoldOff: {
    marginBottom: 10 ,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    backgroundColor: '#505050',
    borderWidth: 3.5,
    borderColor: '#505050',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
  // FR : Bouton émeraude activé avec coins arrondis, bordure verte solide et contenu centré en colonne
// EN : Emerald button active with rounded corners, solid green border, and centered column content
  buttonEmeraldOn: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 3.5,
    borderColor: '#42DB71',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
  // FR : Bouton émeraude désactivé avec coins arrondis, ombre portée, fond et bordure gris foncé, contenu centré en colonne
// EN : Emerald button inactive with rounded corners, shadow, dark gray background and border, centered column content
  buttonEmeraldOff: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    backgroundColor: '#505050',
    borderWidth: 3.5,
    borderColor: '#505050',
    borderStyle: 'solid',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    height: 180,
  },
  
});

export default styles;
