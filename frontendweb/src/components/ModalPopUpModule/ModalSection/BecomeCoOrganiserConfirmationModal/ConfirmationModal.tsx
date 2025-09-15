// Import Modules
import React from 'react';
import { Pressable, Text, View } from 'react-native';

// Import Contexts
import { useSelector } from 'react-redux';

// Import Vectors
import { Vectors } from '../../../../constants/Vectors';
import { RootState } from '../../../../redux/Store';

// Import Styles
// Attention - ce fichier utilise les styles de parent BecomeCoOrganiser
import styles from '../../../ActivitySection/ActivityDetailsBecomeCoOrganiser/Styles/Web';

// TypeScript interfaces
interface ConfirmationModalProps {
    message: string;
    onClose: () => void;
}

// Logique de component commence ici --------------------------------------------------
const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ message, onClose }) => {
    // Contexts
    const { translations } = useSelector((state: RootState) => state.language);
    const t = translations.JsonConfirmFriendshipPopup;

    return (
        <View style={styles.container}>
            <View style={styles.innerContainer}>
                <Vectors.Checkbox width={40} height={40} />
                <Text>
                    {message}
                </Text>
            </View>
            <View>
                <Pressable onPress={onClose}>
                    <Text>{t.JsonButtonClose}</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default ConfirmationModal;
