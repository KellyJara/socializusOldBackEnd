// 🇫🇷 Ce modal sert à inviter l'utilisateur à compléter son profil avant de poursuivre. (FrameFigma072A)(FrameFigma041)(FrameFigma031)
// 🇬🇧 This modal is used to prompt the user to complete their profile before proceeding. (FrameFigma072A)(FrameFigma041)(FrameFigma031)

// Import Modules
import React from 'react';
import {Modal, Platform, Text, View} from 'react-native';

// Import Vectors
import {Vectors} from '../../../../constants/Vectors';
import ButtonNext from '../../../ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../ButtonSection/PreviousButton/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

// import styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

interface CompleteProfileScreenProps {
  onClose: () => void;
  isVisible?: boolean;
  userFriendId: string;
  action?: string;
  phone?: boolean;
  dateOfBirth?: boolean;
  activityId?: string;
  moreAboutYou?: boolean;
}

// Logique de component commence ici --------------------------------------------------

export const CompleteProfileScreen: React.FC<CompleteProfileScreenProps> = ({
  onClose,
  isVisible,
  userFriendId,
  action,
  phone,
  dateOfBirth,
  activityId,
  moreAboutYou,
}) => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {translations} = useSelector((state: RootState) => state.language);

  const step = moreAboutYou ? 3 : 4;
  const t =
    translations.JsonActivityPages.JsonActivityManagement
      .JsonMainInformationScreen;

  /**
   * 🇫🇷 Retourne un message contextuel pour le modal de complétion de profil. Si l'utilisateur n'a pas renseigné son numéro de téléphone ou sa date de naissance (ou les deux),
   * cette fonction renvoie un message adapté pour l'inviter à compléter son profil.
   * 🇬🇧 Returns a contextual message for the profile completion modal.If the user has not provided their phone number or date of birth (or both),this function returns an appropriate message prompting them to complete their profile.
   */
  const getModalMessageCreateActivity = () => {
    if (phone && dateOfBirth) {
      return t.JsonPhone;
    }
    if (phone) {
      return t.JsonPhone;
    }
    if (dateOfBirth) {
      return t.JsonBirthDayCreateActivity;
    }
    if (moreAboutYou) {
      return t.JsonAboutMePrompt;
    }
    return;
  };

  const getModalMessageParticipateActivity = () => {
    if (dateOfBirth) {
      return t.JsonBirthDayPartcipateActivity;
    }
    if (moreAboutYou) {
      return t.JsonAboutMe;
    }

    return;
  };

  return (
         <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
            <View style={styles.container}>
                <View style={styles.modal}>
                    <View>
                        <Vectors.ProfilesConfidential />
                    </View>
                    <View>
                        {action === "createActivity" ? (
                            <Text style={styles.modalTitle}>
                            {getModalMessageCreateActivity()}
                            </Text>
                        ) : action === "participateActivity" ? (
                            <Text style={styles.modalTitle}>
                            {getModalMessageParticipateActivity()}
                            </Text>
                        ) : (
                            <Text style={styles.modalTitle}>
                            {translations.JsonProfilePages.JsonMyProfileScreen.JsonDialogChatIncompleteProfile}
                            </Text>
                        )}
                        </View>


                    <View style={styles.innerContainer}>
                    <ButtonNext
                        handleNextStep={() => {
                            navigation.navigate('EditProfile', {
                            currentStep: step ,
                            userFriendId: userFriendId, 
                            action: action,
                            activityId: activityId,
                            });
                            onClose();  
                        }}
                        btnText={translations.JsonProfilePages.JsonEditProfileScreen.JsonContinueButton}
                        />
                        <ButtonPrevious onPrevStep={onClose} btnText={translations.JsonProfilePages.JsonEditProfileScreen.JsonCancelButton}/>
                    </View>
                </View>
            </View>
        </Modal>
  );
};
