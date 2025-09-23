// Fr Cette page affiche l'étape 1 du formulaire pour modifier une activité de type VIP(FrameFigma038A,FrameFigma038B)
// En This page displays the first step of the form to edit an activity of type VIP (FrameFigma038A,FrameFigma038B)

import React, { useState } from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import SliderComponent from '../../../../components/GeneralSection/Slider/SliderComponent';
import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import countriesListSquareFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlagsSquare';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import ProgressBar from '../../../../components/ProgressBarSection/Code';

//Import le type des props
import { EditActivityHelpForOrganizersScreenProps } from '../../../../types/Activity/EditActivityTypes';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();


const EditActivityHelpForOrganizersScreen = ({
    onNextStep,
    onPrevStep,
    setHeaderTitle,
    rolePremium
}: EditActivityHelpForOrganizersScreenProps) => {

    // const {translations} = useLanguage();
    const { translations } = useSelector((state: RootState) => state.language);
    const { user } = useSelector((state: RootState) => state.user);

    // var pour afficher le pop up ComingSoon
    const [modalVisible, setModalVisible] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    const [chooseCommunity] = useState(false);
    const [peopleMet] = useState(false);
    const [peopleMyLanguage] = useState(false);
    const [peopleMetOrga] = useState(false);
    const [peopleLoveTopics] = useState(false);
    const [aroundMeSliderValue, setAroundMeSliderValue] = useState<number | number []>(4);
    const [aroundPointSliderValue, setAroundPointSliderValue] = useState<number | number[]>(6);
    const [peopleChoiceLanguages, setPeopleChoiceLanguages] = useState<string[]>([]);

    const flagsDetails = countriesListSquareFlags.filter(flag => {
        const languageSpokenFlag = user?.preferences.spokenLanguage?.includes(flag.bigram);
        return languageSpokenFlag;
    });

    const handleSpokenLanguageChange = (bigram: string) => {
        setPeopleChoiceLanguages(
            peopleChoiceLanguages.includes(bigram) ? peopleChoiceLanguages.filter(b => b !== bigram) : [...peopleChoiceLanguages, bigram],
        );
    };

    const chooseCommunityFunction = () => {
        if (rolePremium === 'noStarUser') {
            setModalVisible(true);
            setModalMessage('This feature will be available for VIP gold star members or more!');
        } else {
            //setChooseCommunity(prevState => !prevState);
            setModalVisible(true);
            setModalMessage('🚧 We are working on this feature');
        }
    };
    const peopleMetFunction = () => {
        if (rolePremium != 'diamondStarUser') {
            setModalVisible(true);
            setModalMessage('This feature will be available for VIP diamond star members!');
        } else {
            setModalVisible(true);
            setModalMessage('🚧 We are working on this feature');
        }
    };
    const peopleMyLanguageFunction = () => {
        if (rolePremium !== 'emeraldStarUser' && rolePremium !== 'diamondStarUser') {
            setModalVisible(true);
            setModalMessage('This feature will be available for VIP emerald star members or more!');
        } else {
            setModalVisible(true);
            setModalMessage('🚧 We are working on this feature');
        }
    };
    const peopleMetOrgaFunction = () => {
        if (rolePremium !== 'rubyStarUser' && rolePremium !== 'emeraldStarUser' && rolePremium !== 'diamondStarUser') {
            setModalVisible(true);
            setModalMessage('This feature will be available for VIP ruby star members or more!');
        } else {
            setModalVisible(true);
            setModalMessage('🚧 We are working on this feature');
        }
    };
    const peopleLoveTopicsFunction = () => {
        if (rolePremium != 'diamondStarUser') {
            setModalVisible(true);
            setModalMessage('This feature will be available for VIP diamond star members!');
        } else {
            setModalVisible(true);
            setModalMessage('🚧 We are working on this feature');
        }
    };

    const handlePrevStep = () => {
        setHeaderTitle('Manage Participation')
        onPrevStep();
    }

    const handleNextStep = () => {
        setHeaderTitle('Activity topic');
        onNextStep();
    }
    return (
        <View style={styles.container}>
            <ProgressBar currentStepIndex={3}/>
            <Text style={styles.textbtn}>
                {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonAppWillHelpToAttractPeopleMessage}
            </Text>
            <View style={styles.contentContainer}>
                <Text style={styles.textbtn}>
                    {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonChooseYourCommunity}
                </Text>
                <SwitchBtn state={chooseCommunity} setState={chooseCommunityFunction} />
            </View>
            {chooseCommunity === true && (
                <View style={styles.twoSliders}>
                    <View>
                        <Text style={styles.sliderText}>
                            {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleAroundMe}
                        </Text>
                        <SliderComponent min={2} max={20} sliderValue={aroundMeSliderValue}
                            setSliderValue={setAroundMeSliderValue} />
                    </View>
                    <View>
                        <Text style={styles.sliderText}>
                            {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleAroundMeetingPoint}
                        </Text>
                        <SliderComponent min={2} max={20} sliderValue={aroundPointSliderValue}
                            setSliderValue={setAroundPointSliderValue} />
                    </View>
                </View>
            )}
            <Modal modalVisible={modalVisible} onClose={() => setModalVisible(false)}
                children={<Text>{modalMessage}</Text>} />
            <View style={styles.contentContainer}>
                <Text style={styles.textbtn}>
                    {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleIMet}
                </Text>
                <SwitchBtn state={peopleMet} setState={peopleMetFunction} />
            </View>
            <View style={styles.contentContainer}>
                <Text style={styles.textbtn}>
                    {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleWithMyLanguage}
                </Text>
                <SwitchBtn state={peopleMyLanguage} setState={peopleMyLanguageFunction} />
            </View>
            {peopleMyLanguage === true && user?.spokenLanguage && (
                <View style={styles.flagsContainer}>
                    {flagsDetails.map(({ FlagComponent, bigram }: { FlagComponent: React.ComponentType<{ width: number, height: number }>, bigram: string }) => (
                        <TouchableOpacity
                            key={bigram}
                            onPress={() => handleSpokenLanguageChange(bigram)}
                            style={[styles.flagWrapper, peopleChoiceLanguages.includes(bigram) ? styles.flagWrapperSelected : {}]}>
                            <FlagComponent width={30} height={30} />
                        </TouchableOpacity>
                    ))}
                </View>
            )}
            <View style={styles.contentContainer}>
                {/* text a corriger dans json, pas pareil que figma */}
                <Text style={styles.textbtn}>
                    {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleIMetAsOrganizer}
                </Text>
                <SwitchBtn state={peopleMetOrga} setState={peopleMetOrgaFunction} />
            </View>
            <View style={styles.contentContainer}>
                <Text style={styles.textbtn}>
                    {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleWhoLoveMyTopic}
                </Text>
                <SwitchBtn state={peopleLoveTopics} setState={peopleLoveTopicsFunction} />
            </View>
            <BottomWhiteNav 
                items={[
                {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
                {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep()},
                ]}
            />
        </View>
    );
};

export default EditActivityHelpForOrganizersScreen;
