import React, {useEffect, useState} from 'react';
import { Platform, Pressable, Text, View} from 'react-native';

// Import Components
//import SelectButtonWithIcon from "../../../ButtonSection/SelectWithIconButton/Code";
import MyButtonPress from '../../../../components/ButtonSection/PressButton/Code';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';

// Import Contexts
import {useSelector} from 'react-redux';

// Import Vectors
import {Vectors} from '../../../../constants/Vectors';
import { RootState } from '../../../../redux/Store';

// Import Styles
import StylesAndroid from '../BecomeCoOrganiserConfirmationModal/Styles/Android';
import StylesIos from '../BecomeCoOrganiserConfirmationModal/Styles/Ios';
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

// TypeScript interfaces
interface CreateRequestModalProps {
    conditions: string[];
    gifts: string[];
    onConfirm: () => void;
    showCoOrganizers: boolean;
    closeCoOrganizersPopup: () => void;
    orgaFirstName?: string;
}

interface ConditionsGifts {
    id: number;
    text: string;
    icon: React.JSX.Element;
}

const CreateRequestModal: React.FC<CreateRequestModalProps> = ({conditions, gifts, onConfirm, showCoOrganizers, closeCoOrganizersPopup, orgaFirstName}) => {
    // Contexts
    const {translations} = useSelector((state: RootState) => state.language);

    // Define the conditions/gifts texts and icons
    const conditionButtons: ConditionsGifts[] = [
        {id: 1, text: translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerReceivePrivateMessage, icon: <Vectors.ProfilesEmail/>},
        {id: 2, text: translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerComeEarly, icon: <Vectors.GreenClock/>},
    ];

    const giftButtons: ConditionsGifts[] = [
        {id: 1, text: translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerOfferDrink, icon: <Vectors.FreeDrink/>},
        {id: 2, text: translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerOfferPass, icon: <Vectors.FreePass/>},
        {id: 3, text: translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerOfferOtherGift, icon: <Vectors.OtherGift/>},
    ];

    // State to manage the acceptance of conditions
    const [conditionsAccepted, setConditionsAccepted] = useState<boolean>(conditions.length === 0 || conditions.every(condition => condition === ''));

    const confirmOrganize = () => {
        closeCoOrganizersPopup();
        onConfirm();
    }

    const [acceptedConditions, setAcceptedConditions] = useState<number[]>([]);

    const toggleCondition = (id: number) => {
        setAcceptedConditions(prev =>
            prev.includes(id) ? prev.filter(cond => cond !== id) : [...prev, id]
        );
    };

    useEffect(() => {
        // Reset conditions when the modal is closed
        if (!showCoOrganizers) {
            setAcceptedConditions([]);
            setConditionsAccepted(conditions.length === 0 || conditions.every(condition => condition === ''));
        }
    }, [showCoOrganizers]);

    return (
        <Pressable onPress={(e) => e.stopPropagation()}>
            <View style={styles.container}>
                {!conditionsAccepted ? (
                <View style={styles.innerContainer}>
                    <View><Text style={styles.modalStepTitle}>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseTitle}</Text></View>
                    <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseMessage}</Text>
                    <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseConditions}</Text>

                    <View style={styles.btnContainer}>
                        {conditions.map((condition, index) => (
                        conditionButtons.map((button) => (
                            button.id === parseInt(condition) && (
                                <View key={index} style={styles.textAndButtonContainer}>
                                    <View style={styles.lineTextIcon}>
                                        {button.icon}
                                        <Text>{button.text}</Text>
                                    </View>
                                    <SwitchBtn
                                            state={acceptedConditions.includes(button.id)}
                                            setState={() => toggleCondition(button.id)}
                                        />
                                </View>
                            )
                        ))))}
                    </View>

                    <MyButtonPress
                        text={translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton}
                        txtCol={acceptedConditions.length !== conditions.length ? 'black' : 'white'} txtS={16} txtFW={acceptedConditions.length !== conditions.length ? 'normal' : 'bold'}
                        w={300} h={35} bgC={acceptedConditions.length !== conditions.length ? '#E9E9E9' : '#59C09B'} br={10} b={1} bC='#B9B9B9'
                        cb={() => setConditionsAccepted(true)}
                        disabled={acceptedConditions.length !== conditions.length}
                    />
                </View>
                ) : (
                <View style={styles.innerContainer}>
                    {gifts.length === 0 || gifts.every(gift => gift === '') ? (
                    <>
                        <View><Text style={styles.modalStepTitle}>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseNoOptionsTitle}</Text></View>
                        <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseMessage}</Text>
                    </>
                    ) : (
                    <>
                        <View><Text style={styles.modalStepTitle}>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseReward.replace('#', orgaFirstName)}</Text></View>
                        <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseGiftsToGet}</Text>
                    </>
                    )}

                    <View style={styles.btnContainer}>
                        {gifts.map((gift, index) => (
                            giftButtons.map((button) => (
                                button.id === parseInt(gift) && (
                                    <View key={index} style={[styles.lineTextIcon, {width: '100%'}]}>
                                        {button.icon}
                                        <Text>{button.text}</Text>
                                    </View>
                                )
                            ))
                        ))}
                    </View>
                    
                    <View style={styles.multipleButtonContainer}>
                        <MyButtonPress
                            text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseConfirmButton} txtCol={'white'} txtS={16} txtFW={'bold'} br={10}b={1} bC='#B9B9B9'
                            w={300} h={35} bgC='#59C09B'
                            cb={confirmOrganize}
                        />
                        <MyButtonPress
                            text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonCoOrganiseBackButton} txtCol={'black'} txtS={16} txtFW={'bold'}
                            w={150} h={20} bgC='#FFFFFF' br={10}
                            cb={gifts.length === 0 || gifts.every(gift => gift === '') ? closeCoOrganizersPopup : () => setConditionsAccepted(false)}
                        />
                    </View>
                </View>
                )}
            </View>
        </Pressable>
    );
};

export default CreateRequestModal;
