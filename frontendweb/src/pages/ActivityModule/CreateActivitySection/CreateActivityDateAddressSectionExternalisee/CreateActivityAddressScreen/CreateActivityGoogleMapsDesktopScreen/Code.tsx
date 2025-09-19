//🇫🇷 Cette page affiche uniquement l'étape 2 pour modifier une activité via un lien Google Maps (FrameFigma032C)
//🇬🇧 This page only displays step 2 for creating an activity using a Google Maps link (FrameFigma032C)

// Import Modules
import React,{ useState, useRef, useEffect, Dispatch } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Import Components
import AddressAutoPickerActivity from '../../../../../../components/PickerSection/AddressAutoAcitivitiesPicker/AddressAutoPickerActivity';
import SwitchBtn from '../../../../../../components/ButtonSection/SwitchButton/Code';
import Maps from '../../../../../../components/PickerSection/AddressMapPickerWeb/Maps';
import TextInputCustomComponent from '../../../../../../components/GeneralSection/TextInputCustom/Code';

// Import Contexts
import { useError } from '../../../../../../contexts/ErrorContext';

// Import Services
import { getMyPosition } from '../../../../../../services/googleMapsApi/GeoLocationUtils';

// Import Types & Redux
import { CreateActivityLocationDesktopScreenProps } from '../../../../../../types/Activity/CreateActivityTypes';
import { CoordsType, PostalCodeType, UrlType, LocationType } from '../../../../../../types/Activity/LocationsTypes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../redux/Store';
import ActivitiesSlice, { CurrentActivitySwitch } from '../../../../../../redux/Features/Activity/activitySlice';
import {Activity} from '../../../../../../redux/Features/Activity/activityTypes';

import { useActionBus } from '../../../../../../../src/contexts/CreateActivityStep1Context';

// Import Styles
import styles from "../Styles/Web";

type Props = CreateActivityLocationDesktopScreenProps & {
  setIsValidAddress: Dispatch<React.SetStateAction<boolean>>;
};

const CreateActivityGoogleMapsDeskstopScreen = ({ setHeaderTitle, setIsError, setIsValidAddress }: Props) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { translations } = useSelector((state: RootState) => state.language);
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const { error, setError } = useError();
  const [switchMetroBtn, setSwitchMetroBtn] = useState<boolean>(currentActivitySwitch.switchMetroBtn || false);
  const [metroStation, setMetroStation] = useState<string>(currentActivity.metroStation || '');
  const [googleUrl, setGoogleUrl] = useState<UrlType>(currentActivity.googleUrl ? { url: currentActivity.googleUrl } : { url: '' });
  const [isGoogleUrlResponseOnError, setIsGoogleUrlResponseOnError] = useState<boolean>(false);
  const [Coords, setCoords] = useState<CoordsType>({
    lat: currentActivity.location?.latitude ?? 48.8738,
    lng: currentActivity.location?.longitude ?? 2.295,
  });
  const [query, setQuery] = useState<string | string | number | boolean>(currentActivity.location?.address ? currentActivity.location.address : '');
  const [postalCode, setPostalCode] = useState<PostalCodeType | object>(
    currentActivity.location?.postalCode ? { postalCode: currentActivity.location.postalCode } : {}
  );
  const [conditionNeed, setConditionNeed] = useState<boolean>(currentActivitySwitch.conditionNeedLoc ?? false);
  const googleUrlRef = useRef<UrlType>(googleUrl);
  const myPositionRef = useRef<boolean>(!!currentActivity.myPosition);
  const [myPositionGoogleUrl, setMyPositionGoogleUrl] = useState<UrlType>(googleUrl);
  const [positionIsLoading, setPositionIsLoading] = useState<boolean>(false);
  const selectedButtonRef = useRef<string>(currentActivitySwitch.butLoc);
  const { register, unregister } = useActionBus();

  useEffect(() => {
    console.log(JSON.stringify(currentActivitySwitch,null,2));
    console.log(JSON.stringify(currentActivity,null,2));
    if(!!myPositionRef.current || currentActivitySwitch.butLoc === "My GPS Position"){
      setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityWithGPSPosition);
      if(!myPositionRef.current){
        handleMyPositionButton(false)
      }else{
        setConditionNeed(true);
      }
    }else{
      setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityWithGoogleMapsURL)
    }
  }, []);

  const handleMyPositionButton = (gpsActif : boolean) => {
    if(positionIsLoading){// On ne fait rien si la position est entrain de charger
      return;
    } 
    setConditionNeed(false);
    if(gpsActif){
      initGoogleUrl();
    }else{
      setPositionIsLoading(true);
      initGPSPosition();
    }
  }

  const initGoogleUrl = () => {
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityWithGoogleMapsURL);
    setGoogleUrl({url : ''});
    googleUrlRef.current = {url : ''};
    myPositionRef.current = false;
    setCoords({ lat: 48.8738, lng: 2.295 });
    setPostalCode({ postalCode: '' });
    selectedButtonRef.current = "with link Url";
  }

  const initGPSPosition = async () => {
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityWithGPSPosition);
    selectedButtonRef.current = "My GPS Position";
    await getMyPosition(setCoords, setPostalCode, setMyPositionGoogleUrl, myPositionRef, currentActivity, Coords);
    setConditionNeed(true);
    setPositionIsLoading(false);
  }

  const validateGoogleUrl = (url: UrlType) => {
    const regex = /^https:\/\/(?:www\.google\.[a-zA-Z]{2,3}\/)?maps[/.][^\s/.]+.*$/;
    const urlText = url.url as string;
    return !!urlText && regex.test(urlText);
  };

  const handleGoogleUrlChange = (newUrl: UrlType) => {
    setGoogleUrl(newUrl);
    googleUrlRef.current = newUrl;
    const isValid = validateGoogleUrl(newUrl);
    setConditionNeed(isValid);
    setIsGoogleUrlResponseOnError(!isValid);
  };

  const handleMetroChange = (text: string) => {
    const cleanedText = text.replace(/[^a-zA-ZÀ-ſ0-9'\-\s]/g, '');
    setConditionNeed(cleanedText.length > 0)
    setMetroStation(cleanedText);
  };

  const handleSwitchChange = (value: boolean) => {
    setSwitchMetroBtn(value);
    setConditionNeed(value ? metroStation.length > 0 : (myPositionRef.current || validateGoogleUrl(googleUrl)));
  };

  const setCurrentActivity = (data: Activity) => dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  const setCurrentActivitySwitch = (data: Partial<CurrentActivitySwitch>) =>
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({ ...currentActivitySwitch, ...data }));

  const saveCurrentActivity = () => {
    const location = {
      address: '',
      latitude: Coords.lat ?? 48.8738,
      longitude: Coords.lng ?? 2.295,
      postalCode: (postalCode as { postalCode: string }).postalCode || ""
    } as LocationType;

    setCurrentActivity({ ...currentActivity,
      location, googleUrl: myPositionRef.current? myPositionGoogleUrl.url : googleUrl.url, myPosition: myPositionRef.current,
      metroStation: switchMetroBtn ? metroStation : '', infoLine: '',
      isShadowBanned: currentActivity.isShadowBanned ?? false, 
    } as Activity);

    setCurrentActivitySwitch({ ...currentActivitySwitch,
      butLoc: selectedButtonRef.current, conditionNeedLoc: true, switchMetroBtn : switchMetroBtn,
    });
  }

  const handleNextStep = () => {
    if(positionIsLoading){
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonPositionLoadingError);
      setIsError(true);
      return;
    }else if (!myPositionRef.current && !validateGoogleUrl(googleUrl)) {
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonOnlineErrorMessage);
      setIsError(true);
      return;
    } else if (switchMetroBtn && metroStation.length === 0) {
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonMetroErrorMessage);
      setIsError(true);
      return;
    }
    setIsValidAddress(conditionNeed);
    saveCurrentActivity();
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
  };

  useEffect(() => {
    setIsValidAddress(conditionNeed);
  }, [setIsValidAddress, conditionNeed]);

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
  const [dots, setDots] = useState('');
  useEffect(() => {
    const interval = setInterval(() => setDots(d => d.length < 3 ? d + '.' : ''), 500);
    if (!positionIsLoading){
      clearInterval(interval);
    }
  }, [positionIsLoading]);

      // Rendre 'handleNextStep()' déclenchable par le parent 
  const latestValidationRef = useRef<() => void>(() => null);
  latestValidationRef.current = handleNextStep;

  useEffect(() => {
    const id = 'CreateActivityGoogleMapsDeskstopScreen'; // même id que celui utilisé dans le parent
    register(id, () => latestValidationRef.current());
    return () => unregister(id);
  }, [register, unregister]);
  

  return (
    <View style={styles.container}>
      <View style={styles.addressAutoPicker}>
      <AddressAutoPickerActivity
        placeholder={translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonGoogleMapPlaceholder}
        query={query}
        setQuery={setQuery}
        selectedButtonRef="with link Url"
        address=""
        setAddress={() => {/*Todo*/}}   
        handleAddressChange={() => {/*Todo*/}}   
        setCoords={setCoords}
        setPostalCode={setPostalCode}
        addressRef=""
        setConditionNeed={setConditionNeed}
        setMyPositionGoogleUrl={setMyPositionGoogleUrl}
        onPlaceSelected={() => {/*Todo*/}}  
        googleUrl={googleUrl}
        setGoogleUrl={setGoogleUrl}
        googleUrlRef={googleUrl}
        handleGoogleUrlChange={handleGoogleUrlChange}
        isGoogleUrlResponseOnError={isGoogleUrlResponseOnError}
        setIsGoogleUrlResponseOnError={setIsGoogleUrlResponseOnError}
        isNewAddress={false}
        setIsNewAddress={() => {/*Todo*/}}     //TODO
        myPositionRef={myPositionRef.current}
        myPositionGoogleUrl={myPositionGoogleUrl}
        cb={() => {/*Todo*/}}    
        validateGoogleUrl={validateGoogleUrl}
        error={error}
        errorContent={translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonOnlineErrorMessage}
        validateConditionNeed={() => true}
        setError={setError}
      />
      </View>
      <View style={styles.map}>
          <Maps Coords={Coords} setMyPositionGoogleUrl={() => {/*Todo*/}} myPosition={{ current: false }} />  {/*TODO setMyPositionGoogleUrl*/}
      </View>
      <View style={[styles.switchBtn, {marginBottom: 0}]}>
        <Text style={styles.textPosbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonMeetingPoint}
        </Text>
        <SwitchBtn state={myPositionRef.current || positionIsLoading} setState={() =>{handleMyPositionButton(myPositionRef.current)}} />
      </View>
      <Text style={styles.description}>(📍 {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAllowsGPS})</Text>
      {positionIsLoading && (
        <View style={{ justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <ActivityIndicator size="large" color="#59C09B" />
          <Text style={{ fontSize: 16, fontWeight: '500', marginTop: 10, color: '#555', textAlign: 'center' }}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonPositionLoading + dots}
          </Text>
        </View>
      )}
      <View style={[styles.switchBtn, {marginTop: 0}]}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAddMetroIndication}
        </Text>
        <SwitchBtn state={switchMetroBtn} setState={handleSwitchChange} />
      </View>
      {switchMetroBtn && (
        <View style={styles.placeholder}>
          <TextInputCustomComponent placeholderText="add your metro station" value={metroStation} handleTextChange={handleMetroChange} />
        </View>
      )}
      {/*
      <BottomWhiteNavigator
        items={[
          { label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: handlePrevStep },
          { label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: handleNextStep, disabled: !conditionNeed },
        ]}
      />
      */}

    </View>
  );
};

export default CreateActivityGoogleMapsDeskstopScreen;