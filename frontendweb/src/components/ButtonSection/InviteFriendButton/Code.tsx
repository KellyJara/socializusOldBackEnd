// components/Buttons/InviteFriendsButton.tsx (ou un chemin similaire)
import React from 'react';
import { Text, Pressable, ViewStyle, useWindowDimensions } from 'react-native';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store'; // Assurez-vous que le chemin est correct
import StyleDesktop from './Styles/StyleDesktop'; 
import StyleMobile from './Styles/StyleMobile';
import StyleTablet from './Styles/StyleTablet';

interface InviteFriendsButtonProps {
  style?: ViewStyle; // Pour permettre de passer des styles supplémentaires de l'extérieur
}

const InviteFriendsButton: React.FC<InviteFriendsButtonProps> = ({ style }) => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user); // Récupérer l'utilisateur ici si nécessaire
    const { width } = useWindowDimensions();
    const isMobile = width < 468; // Pour les téléphones
    const isTablet = width >= 468 && width < 1024; // Pour les tablettes

      let styles;
      if (isMobile) {
        styles = StyleMobile;
      } else if (isTablet) {
        styles = StyleTablet; // Utilise tes styles de tablette ici
      } else {
        styles = StyleDesktop;
      }
  return (
    <Pressable
      style={[styles.buttonInvite, style]} // Appliquer les styles par défaut et les styles passés
      onPress={() => navigation.navigate('InviteFriends', { userId: user?._id })}
    >
      <Text style={styles.textbutton}>
        {translations.JsonAchievementsPages.JsonVipBadgesScreen.JsonInvite}
      </Text>
    </Pressable>
  );
};

export default InviteFriendsButton;

// Créer un fichier de style pour ce bouton (e.g., components/Buttons/Styles/InviteFriendsButtonStyles.ts)
// Importez vos variables de styles globales si vous en avez (ex: colors, fonts)
// import Colors from '../../../constants/Colors';
// import Fonts from '../../../constants/Fonts';

/* Exemple de styles pour InviteFriendsButtonStyles.ts */
// import { StyleSheet } from 'react-native';
// const styles = StyleSheet.create({
//   buttonInvite: {
//     // Vos styles pour le bouton d'invitation
//     backgroundColor: 'blue',
//     padding: 10,
//     borderRadius: 5,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   textbutton: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });
// export default styles;