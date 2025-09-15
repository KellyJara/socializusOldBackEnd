// Fr  Styles Ios VipBadgeAdvantagesGoldScreen( FrameFigma052A )
// En   Styles Ios VipBadgeAdvantagesGoldScreen( FrameFigma052A )

import { StyleSheet } from "react-native";



const styles = StyleSheet.create({
  // FR : Conteneur flexible prenant tout l'espace disponible avec alignement centré horizontalement
// EN : Flexible container taking all available space with horizontally centered alignment
  container: {
    flex: 1,
    alignItems:'center',
  },
    // FR : Conteneur de titre avec contenu centré et marges verticales de 5%
// EN : Title container with centered content and vertical margins of 5%
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:'5%',
    marginBottom:'5%',    
  },
   // FR : Titre en gras, centré, avec taille de police 13
// EN : Bold title, centered, with font size 13
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },
  // FR : Carte avec fond blanc, disposition en ligne, coins arrondis, marges verticales, taille fixe, position relative, débordement caché, ombre portée, et centrage horizontal
// EN : Card with white background, row layout, rounded corners, vertical margins, fixed size, relative position, hidden overflow, shadow, and horizontal centering
  card: {
    backgroundColor: 'white',
    flexDirection:'row',
    borderRadius: 40,
    marginTop: '5%',
    marginBottom: '5%',
    width: '90%',
    height: '55%',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
    // FR : Image de fond en position absolue, avec marges négatives pour le décalage, taille dépassant la zone et opacité à 0.9
// EN : Background image positioned absolutely, with negative margins for offset, size exceeding container, and opacity set to 0.9
  backgroundImage: {
    position: 'absolute',
    marginLeft:'-40%',
    marginTop:'-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },
  // FR : Titre doré en gras, taille 24, couleur orange dorée, centré
// EN : Gold title, bold, size 24, golden orange color, centered
  goldtitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#FF9100',
    textAlign: 'center',
  },
  // FR : Séparateur avec bordure supérieure orange doré, largeur 70%, marges verticales
// EN : Separator with golden orange top border, 70% width, vertical margins
  separatorG: {
    borderTopWidth: 2,
    borderTopColor: '#FF9100',
    width: '70%',
    marginTop: '3%',
    marginBottom: '12%',
  },
  // FR : Conteneur de texte avec alignement centré et marge inférieure de 10%
// EN : Text container with centered alignment and 10% bottom margin
  textContainer: {
    alignItems:'center',
    marginBottom:'10%',
  },
  // FR : Texte de carte en gras avec alignement centré et marge inférieure de 3%
// EN : Card text bold with centered alignment and 3% bottom margin
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },
  // FR : Image avec taille fixe, position relative, marge négative en haut et en bas
// EN : Image with fixed size, relative position, negative top and bottom margins
  img: {
    width: 150,
    height:  150,
    position: 'relative',
    marginBottom:'-5%',
    marginTop:'-10%',
  },
// FR : Bouton d'invitation avec bord blanc, coins arrondis, dimensions fixes, débordement caché, ombre portée, fond vert clair et contenu centré
// EN : Invite button with white border, rounded corners, fixed size, hidden overflow, shadow, light green background, and centered content
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: '5%',
    width: '50%',
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    backgroundColor: '#59C09B',
    justifyContent: 'center',
    alignItems: 'center',
  },

   // FR : Bouton cellule avec largeur à 80% et marge inférieure de 16
// EN : Cell button with 80% width and 16 bottom margin
  cellButton: {
    width: '47%', 
    marginBottom: 16, 
  },

  // FR : Bouton gris avec coins arrondis, padding vertical et horizontal, alignement centré, ombre légère, hauteur fixe, largeur complète, disposition en ligne
// EN : Grey button with rounded corners, vertical and horizontal padding, centered alignment, subtle shadow, fixed height, full width, row layout
  buttonGrey: {
    backgroundColor: '#505050', 
    borderRadius: 12, 
    paddingVertical: 8, 
    paddingHorizontal: 8, 
    alignItems: 'center', 
    justifyContent: 'center', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 3, 
    height: 80, 
  },

  // FR : Conteneur d'icône et texte en ligne, avec alignement et justification centrés
// EN : Icon and text container in a row, with centered alignment and justification
  iconTextContainer: {
    flexDirection: 'column', // Aligner l'icône et le texte en colonne
    justifyContent: 'center', 
  },

  // FR : Petite image avec dimensions fixes, position relative et marges négatives à gauche, en haut et à droite
// EN : Small image with fixed dimensions, relative position, and negative margins on left, top, and right
  imgsmall: {
    width: 70, // Largeur de l'image (étoile)
    height: 70, // Hauteur de l'image
    marginBottom: 8, // Espace entre l'étoile et le texte
  },

  // FR : Texte de bouton centré, blanc, en gras avec une taille de police de 16
// EN : Button text centered, white, bold, with font size 16
  textbutton: {
    textAlign: 'center', // Centrer le texte
    color: 'white', // Couleur du texte (blanc)
    fontWeight: 'bold', // Texte en gras
    fontSize: 16, // Taille de la police
  },
  // FR : Conteneur de scroll avec alignement centré, padding en bas de 40, et largeur complète
// EN : Scroll container with centered alignment, bottom padding of 40, and full width
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
   // FR : Texte de bouton de navigation en gras, blanc, avec une taille de police de 12
// EN : Navigation button text bold, white, with font size 12
  textButtonNavigate: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  // FR : Conteneur centré avec flex 1 et largeur complète
// EN : Centered container with flex 1 and full width
  centerContainer: {
    alignItems: 'center',
    flex: 1,
  },
  
  
});

export default styles;
