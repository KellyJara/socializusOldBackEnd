import React, {useState} from 'react';
import {Pressable, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

// Import Components
//import SelectButtonWithIcon from "../../../ButtonSection/SelectWithIconButton/Code";
import MyButtonPress from '../../../../components/ButtonSection/PressButton/Code';
import JoinOrCopyButton from '../../../../components/ButtonSection/ActivityDetailsOnlinePopupButton/Code';

// Import Contexts
import {useSelector} from 'react-redux';

// Import Vectors
import { RootState } from '../../../../redux/Store';

// Import Styles
import styles from '../ActivityDetailsOnlineJoinOrCopyPopup/Styles/Web';

// TypeScript interfaces
interface JoinOrCopyModalProps {
    activityLink: string;
    onClose: () => void;
}

const JoinOrCopyModal: React.FC<JoinOrCopyModalProps> = ({ activityLink, onClose }) => {
    // Contexts
    const {translations} = useSelector((state: RootState) => state.language);

    const [isCopied, setIsCopied] = useState(false);

    const handleLinkCopy = () => {
    
        navigator.clipboard.writeText(activityLink ?? "");

        Toast.show({
            type: 'success',
            text1: translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenLinkCopied,
            visibilityTime: 2000,
        });
        setIsCopied(true);
    }

    const handleLinkJoin = () => {
        // Redirection vers le lien
        window.open(activityLink, '_blank');
    }

    return (
        <Pressable onPress={(e) => e.stopPropagation()}>
            <View style={styles.container}>
                <View style={styles.innerContainer}>
                    <View style={styles.modalTop}>
                        <Text style={styles.modalTopText}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenJoinQuestion}</Text>
                    </View>

                    <View style={styles.modalContent}>
                        <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenWhatToDo}</Text>

                        <JoinOrCopyButton
                            buttonType={"copy"}
                            clicked={isCopied}
                            onPress={handleLinkCopy} // Copie le lien dans le presse-papiers
                        />

                        <JoinOrCopyButton
                            buttonType={"join"}
                            onPress={handleLinkJoin} // Redirige vers le lien de l'activité
                        />
                    </View>

                    <View style={styles.modalClose}>
                        <MyButtonPress
                            text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseBackButton} txtCol={'black'} txtS={16} txtFW={'bold'}
                            w={150} h={20} bgC='#FFFFFF' br={10}
                            cb={onClose}
                        />
                    </View>
                </View>
            </View>
        </Pressable>
    );
};

export default JoinOrCopyModal;
