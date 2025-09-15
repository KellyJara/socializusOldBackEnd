// 🇬🇧  This component renders a back arrow that navigates the user to the "VipBadges" screen when pressed.
// 🇫🇷  Ce composant affiche une flèche de retour qui redirige l'utilisateur vers l'écran "VipBadges" lorsqu'on appuie dessus.

import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Vectors } from '../../../constants/Vectors';
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";

interface BackToVipBadgesProps {
  navigateTo: (_screen: string) => void;
}

const BackToVipBadges: React.FC<BackToVipBadgesProps> = ({ navigateTo }) => {
  const {translations}=useSelector((state: RootState)=>state.language);
  return (
    <TouchableOpacity onPress={() => navigateTo(translations.JsonAchievementsPages.JsonTitleVipBadges)}>
      <View style={{ marginLeft: 15 }}>
        <Vectors.LeftArrow />
      </View>
    </TouchableOpacity>
  );
};

export default BackToVipBadges;
