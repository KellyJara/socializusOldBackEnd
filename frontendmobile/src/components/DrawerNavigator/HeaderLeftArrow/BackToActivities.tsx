// 🇬🇧 This component renders a back arrow that triggers the goBack function, typically used to return to the "Activities" screen.
// 🇫🇷 Ce composant affiche une flèche de retour qui déclenche la fonction goBack, généralement utilisée pour revenir à l'écran "Activités".

import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Vectors } from '../../../constants/Vectors';

interface BackToActivitiesProps {
  goBack: () => void;
}

const BackToActivities: React.FC<BackToActivitiesProps> = ({ goBack }) => {
  return (
    <TouchableOpacity onPress={goBack}>
      <View style={{ marginLeft: 15 }}>
        <Vectors.LeftArrow />
      </View>
    </TouchableOpacity>
  );
};

export default BackToActivities;
