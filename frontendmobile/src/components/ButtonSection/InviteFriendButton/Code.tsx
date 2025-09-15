import React from 'react';
import { Text, Pressable, ViewStyle } from 'react-native';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store'; // Assurez-vous que le chemin est correct
import styles from '../../../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesDiamondScreen/Styles/Android'; 

interface InviteFriendsButtonProps {
  style?: ViewStyle; // Pour permettre de passer des styles supplémentaires de l'extérieur
}

const InviteFriendsButton: React.FC<InviteFriendsButtonProps> = ({ style }) => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user); // Récupérer l'utilisateur ici si nécessaire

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