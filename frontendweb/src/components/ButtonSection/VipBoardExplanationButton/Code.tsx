// components/Buttons/VipBoardExplanationButton.tsx (ou un chemin similaire)
import React from 'react';
import { Text, Pressable, View, ViewStyle } from 'react-native';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store'; // Assurez-vous que le chemin est correct
import { Vectors } from '../../../constants/Vectors'; // Assurez-vous que le chemin est correct
import styles from '../../../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesDiamondScreen/Styles/Web'; // Créez un fichier de style dédié

interface VipBoardExplanationButtonProps {
  style?: ViewStyle; // Pour permettre de passer des styles supplémentaires
}

const VipBoardExplanationButton: React.FC<VipBoardExplanationButtonProps> = ({ style }) => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { translations } = useSelector((state: RootState) => state.language);

  return (
    <Pressable
      style={[styles.buttonGrey, style]} // Appliquer les styles par défaut et les styles passés
      onPress={() => navigation.navigate('VipBoardExplanation')}
    >
      <View style={styles.iconTextContainer}>
        <Vectors.StarsDiamond style={styles.imgsmall} />
        <Text style={styles.textButtonNavigate}>
          {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonMoreInformations}
        </Text>
      </View>
    </Pressable>
  );
};

export default VipBoardExplanationButton;

// Créer un fichier de style pour ce bouton (e.g., components/Buttons/Styles/VipBoardExplanationButtonStyles.ts)
/* Exemple de styles pour VipBoardExplanationButtonStyles.ts */
// import { StyleSheet } from 'react-native';
// const styles = StyleSheet.create({
//   buttonGrey: {
//     // Vos styles pour le bouton gris
//     backgroundColor: '#eee',
//     padding: 10,
//     borderRadius: 5,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   iconTextContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   imgsmall: {
//     // Styles pour l'icône
//     marginRight: 5,
//   },
//   textButtonNavigate: {
//     color: 'black',
//     fontSize: 14,
//   },
// });
// export default styles;