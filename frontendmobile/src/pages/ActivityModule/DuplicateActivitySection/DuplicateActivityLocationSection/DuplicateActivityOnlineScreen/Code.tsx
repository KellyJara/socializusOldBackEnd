// Fr Cette page affiche uniquement l'étape 2 pour dupliquer une activité en ligne (FrameFigma032B)
//🇬🇧 This page only displays step 2 for duplicating an activity using an online link (FrameFigma032B)

// Import Modules
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Import Components
import TextInputCustomComponent from '../../../../../components/GeneralSection/TextInputCustom/Code';
import BottomWhiteNav from '../../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import SwitchBtn from '../../../../../components/ButtonSection/SwitchButton/Code';

// Import Types & Redux
import { DuplicateActivityLocationScreenProps } from '../../../../../types/Activity/DuplicateActivityTypes';
import { UrlType, LocationType} from '../../../../../types/Activity/LocationsTypes';
import Vectors from '../../../../../constants/Vectors';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/Store';
import ActivitiesSlice, {CurrentActivitySwitch} from '../../../../../redux/Features/Activities/AtivitiesSlice';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';

// Import Styles
import StylesAndroid from "../Styles/Android";
import StylesIos from "../Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};
const styles = getStyles();

const DuplicateActivityOnlineScreen = ({ onNextStep, onPrevStep, setHeaderTitle, setButLoc, setIsError }: DuplicateActivityLocationScreenProps) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { translations } = useSelector((state: RootState) => state.language);
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);

  const [onlineUrl, setOnlineUrl] = useState<UrlType>(currentActivity.infoLine ? { url: currentActivity.infoLine } : { url: '' });
  const [conditionNeed, setConditionNeed] = useState<boolean>(false);
  const onlineUrlRef = useRef<UrlType>(onlineUrl);

  const allowedDomains = [
    "meet.google.com",
    "call.whatsapp.com",
    "zoom.us",
    "teams.microsoft.com",
    "meet.jit.si",
    "whereby.com",
    "webex.com",
    "gotomeeting.com",
    "join.skype.com",
    "bigbluebutton.org",
    "bbbserver.com",
    "bluejeans.com",
    "zoho.com"
  ];

  useEffect(() => {
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityOnline);
  }, []);

  const validateOnlineUrl = (url: UrlType) => {
    const urlText = url.url as string;
    const urlRegex = /^(https?:\/\/)?([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(\/\S*)?$/;
    const isAllowed = allowedDomains.some(domain => urlText.includes(domain));
    return !!urlText && urlRegex.test(urlText) && isAllowed;
  };

  const handleOnlineUrlChange = (text: string) => {
    const newUrl: UrlType = { url: text };
    setOnlineUrl(newUrl);
    onlineUrlRef.current = newUrl;
    setConditionNeed(validateOnlineUrl(newUrl));
  };

  const showErrorInHeader = (errorMessage: string) => {
    navigation.setOptions({
      headerTitle: () => (
        <Text style={{ fontSize: 20, color: 'white', fontWeight: 'bold', flexWrap: 'wrap', textAlign: 'center' }}>
          {String(errorMessage)}
        </Text>
      ),
      headerStyle: { backgroundColor: 'red' },
      headerLeft: false,
    });
  };

  const setCurrentActivity = (data: Activity) => dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  const setCurrentActivitySwitch = (data: Partial<CurrentActivitySwitch>) =>
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({ ...currentActivitySwitch, ...data }));

  const saveCurrentActivity = () => {
    setCurrentActivity({ ...currentActivity,
      infoLine: onlineUrl.url,
      location: { address: '', latitude: 0, longitude: 0, postalCode: '' } as LocationType, googleUrl: '', myPosition: false,
      metroStation: '', isShadowBanned: currentActivity.isShadowBanned ?? false, disabledLike: currentActivity.disabledLike ?? false,
    } as Activity);

    setCurrentActivitySwitch({...currentActivitySwitch,
      butLoc: 'Online', conditionNeedLoc: true,
    });
  }

  const handleNextStep = () => {
    if (!validateOnlineUrl(onlineUrlRef.current)) {
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonOnlineUrlErrorMessage);
      setIsError(true)
      return;
    }
    saveCurrentActivity();
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
    onNextStep();
  };

  const handlePrevStep = () => {
    saveCurrentActivity();
    onPrevStep();
  };

  return (
    <View style={styles.containerOnlineScreen}>
        <View style={styles.addressAutoPicker}>
      <TextInputCustomComponent
        Icon={Vectors.GeneralColorsLinkChain}
        placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonOnlinePlaceholder}
        value={onlineUrl.url?.toString() ?? ''}
        handleTextChange={handleOnlineUrlChange}
        multiline={true}
        numberOfLines={2}
      />
      </View>
      <View style={[styles.switchBtn, {marginBottom: 0}]}>
        <Text style={styles.textPosbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonMeetingPoint}
        </Text>
        <SwitchBtn state={false} setState={() =>{setButLoc('My GPS Position')}} />
      </View>
      <Text style={styles.description}>(📍 {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAllowsGPS})</Text>

      <BottomWhiteNav
        items={[
          { label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: handlePrevStep },
          { label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: handleNextStep, disabled: !conditionNeed },
        ]}
      />
    </View>
  );
};

export default DuplicateActivityOnlineScreen;
