// Fr Cette page affiche uniquement l'étape 2 pour modifier une activité en ligne (FrameFigma032B)
//🇬🇧 This page only displays step 2 for creating an activity using an online link (FrameFigma032B)

// Import Modules
import React, { useState, useRef, useEffect, Dispatch } from 'react';
import { View, Text } from 'react-native';

// Import Components
import TextInputCustomComponent from '../../../../../../components/GeneralSection/TextInputCustom/Code';
import SwitchBtn from '../../../../../../components/ButtonSection/SwitchButton/Code';

// Import Types & Redux
import { CreateActivityLocationDesktopScreenProps } from '../../../../../../types/Activity/CreateActivityTypes';
import { UrlType, LocationType} from '../../../../../../types/Activity/LocationsTypes';
import Vectors from '../../../../../../constants/Vectors';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../redux/Store';
import ActivitiesSlice, {CurrentActivitySwitch} from '../../../../../../redux/Features/Activities/AtivitiesSlice';
import {Activity} from '../../../../../../redux/Features/Activity/activityTypes';


// Import Styles
import styles from "../Styles/Web";

type Props = CreateActivityLocationDesktopScreenProps & {
  setIsValidAddress: Dispatch<React.SetStateAction<boolean>>;
};

const CreateActivityOnlineDesktopScreen = ({ setHeaderTitle, setButLoc, setIsValidAddress }: Props) => {

  const dispatch = useDispatch();

  const { translations } = useSelector((state: RootState) => state.language);
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);

  const [onlineUrl, setOnlineUrl] = useState<UrlType>(currentActivity.infoLine ? { url: currentActivity.infoLine } : { url: '' });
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
    if (validateOnlineUrl(newUrl)) {
      setIsValidAddress(true);
    } else {
      setIsValidAddress(false);
    }
    setIsValidAddress(validateOnlineUrl(newUrl));
    if (text.length>0){
      setCurrentActivity({ ...currentActivity,
        infoLine: text,
        location: { address: '', latitude: 0, longitude: 0, postalCode: '' } as LocationType, googleUrl: '', myPosition: false,
        metroStation: '', isShadowBanned: currentActivity.isShadowBanned ?? false,
      } as Activity);

      setCurrentActivitySwitch({...currentActivitySwitch,
        butLoc: 'Online', conditionNeedLoc: true,
      });
    }
  };

  useEffect(()=>{
    if(!!currentActivity.infoLine === true) setIsValidAddress(true);
  },[])

  const setCurrentActivity = (data: Activity) => dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  const setCurrentActivitySwitch = (data: Partial<CurrentActivitySwitch>) =>
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({ ...currentActivitySwitch, ...data }));



  return (
    <View style={styles.container}>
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

    </View>
  );
};

export default CreateActivityOnlineDesktopScreen;
