// 🇫🇷 Import des bibliothèques React et React Native de base
// 🇬🇧 Import basic React and React Native libraries
import React from 'react';
import { View, Text, Pressable} from 'react-native';

// 🇫🇷 Import du contexte Redux pour accéder aux traductions
// 🇬🇧 Import Redux context to access translations
import { useSelector } from 'react-redux';

// 🇫🇷 Import des icônes vectorielles utilisées dans le composant
// 🇬🇧 Import vector icons used in the component
import { Vectors } from '../../../../constants/Vectors';

// 🇫🇷 Import du type racine de l'état Redux
// 🇬🇧 Import root type for Redux state
import { RootState } from '../../../../redux/Store';

// 🇫🇷 Import conditionnel des styles adaptés à la plateforme (web ou mobile)
// 🇬🇧 Conditional import of styles depending on platform (web or mobile)
import stylesMobile from '../../../ActivitySection/ActivityDetailsBecomeCoOrganiser/Styles/Android';

const styles =  stylesMobile


// 🇫🇷 Interface TypeScript pour les props du composant
// 🇬🇧 TypeScript interface for the component props
interface ExistingRequestModalProps {
  message: string;
  onClose: () => void;
}

// 🇫🇷 Composant principal : affiche une modale informant d’une demande existante
// 🇬🇧 Main component: displays a modal informing of an existing request
const ExistingRequestModal: React.FC<ExistingRequestModalProps> = ({ message, onClose }) => {
  // 🇫🇷 Récupération des traductions depuis Redux
  // 🇬🇧 Get translations from Redux state
  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonConfirmFriendshipPopup;

  return (
    // 🇫🇷 Conteneur principal de la modale
    // 🇬🇧 Main container of the modal
    <View style={styles.container}>
      
      {/* 🇫🇷 Contenu central de la modale : icône + message */}
      {/* 🇬🇧 Main content of the modal: icon + message */}
      <View style={styles.innerContainer}>
        <Vectors.Checkbox width={40} height={40} />
        <Text>
          {message}
        </Text>
      </View>

      {/* 🇫🇷 Bouton pour fermer la modale */}
      {/* 🇬🇧 Button to close the modal */}
      <View>
        <Pressable onPress={onClose}>
          <Text>{t.JsonButtonClose}</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ExistingRequestModal;
