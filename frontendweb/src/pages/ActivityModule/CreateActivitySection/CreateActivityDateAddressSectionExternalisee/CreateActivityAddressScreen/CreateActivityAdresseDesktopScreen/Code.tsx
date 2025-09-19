//🇫🇷 Cette page affiche uniquement l'étape 2 pour modifier une activité via l'adresse (FrameFigma032A)
//🇬🇧 This page only displays step 2 for creating an activity via the address (FrameFigma032A)


// Import Modules
import React, { useState, useRef, useEffect, Dispatch } from 'react';
import { View, Text} from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Import Components
import SwitchBtn from '../../../../../../components/ButtonSection/SwitchButton/Code';
import TextInputCustomComponent from '../../../../../../components/GeneralSection/TextInputCustom/Code';
import AddressAutoPickerActivity from '../../../../../../components/PickerSection/AddressAutoAcitivitiesPicker/AddressAutoPickerActivity';
import Maps from '../../../../../../components/PickerSection/AddressMapPickerWeb/Maps';

// Import Contexts
import { useError } from '../../../../../../contexts/ErrorContext';

// Import Types & Redux
import { CreateActivityLocationDesktopScreenProps } from '../../../../../../types/Activity/CreateActivityTypes';
import { CoordsType, PostalCodeType, LocationType } from '../../../../../../types/Activity/LocationsTypes';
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

const CreateActivityAdresseDesktopScreen = ({ setHeaderTitle, setButLoc, setIsError, setIsValidAddress }: Props) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { register, unregister } = useActionBus();
  const { translations } = useSelector((state: RootState) => state.language);
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const { error } = useError();

  const [address, setAddress] = useState<string>(currentActivity.location?.address || '');
  const [isNewAddress, setIsNewAddress] = useState<boolean>(false);
  const [query, setQuery] = useState<string>(currentActivity.location?.address || '');
  const [Coords, setCoords] = useState<CoordsType>({
    lat: currentActivity.location?.latitude ?? 48.8738,
    lng: currentActivity.location?.longitude ?? 2.295,
  });
  const [postalCode, setPostalCode] = useState<PostalCodeType | object>(
    currentActivity.location?.postalCode ? { postalCode: currentActivity.location.postalCode } : {}
  );
  const [switchMetroBtn, setSwitchMetroBtn] = useState<boolean>(currentActivitySwitch.switchMetroBtn || false);
  const [metroStation, setMetroStation] = useState<string>(currentActivity.metroStation || '');
  const [conditionNeed, setConditionNeed] = useState<boolean>(currentActivitySwitch.conditionNeedLoc ?? false);

  const conditionNeedRef = useRef<boolean>(conditionNeed);
  const addressRef = useRef<string>(address);
  const metroStationRef = useRef<string>(metroStation);

  const adressePlaceholder: string = translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAddressPlaceholder;

  useEffect(() => {
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityAddress);

    if(currentActivitySwitch.butLoc !== "Address"){
      setCoords({ lat: 48.8738, lng: 2.295 }) // Coordonnée par default
      setPostalCode({})
    }
  }, []);

  const handleAddressChange = (text: string) => {
    const trimmedText = text.slice(0, 100);
    let formattedAddress = trimmedText.replace(/^\s+/, "");
    const parts = trimmedText.split(' - ');
    if (parts.length > 1) {
      const placeName = parts[0];
      const placeAddress = parts.slice(1).join(' - ');
      formattedAddress = `${placeName}, ${placeAddress}`;
    }
    setAddress(formattedAddress);
    setQuery(formattedAddress);
    setIsNewAddress(true);
    const isAddressValid = formattedAddress.length > 0;
    conditionNeedRef.current = isAddressValid;
    setConditionNeed(isAddressValid);
  };

  const handleMetroChange = (text: string) => {
    const cleanedText = text
      .replace(/^\s+/, '')                         // Supprime les espaces au début
      .replace(/[^a-zA-ZÀ-ſ0-9'\-\s]/g, '')        // Supprime les caractères non autorisés
      .replace(/\s+$/, ' ')
    conditionNeedRef.current = cleanedText.length > 0;
    metroStationRef.current = cleanedText;
    setMetroStation(cleanedText);
  };

  const handleSwitchChange = (value: boolean) => {
    setSwitchMetroBtn(value);
    conditionNeedRef.current = value ? metroStation.length > 0 : address.length > 0;
  };

  const validateConditionNeed = (): boolean => {
    if (!address) {
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAddressErrorMessage);
      setIsError(true);
      return false;
    }
    if (switchMetroBtn && metroStation.length === 0) {
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonMetroErrorMessage);
      setIsError(true);
      return false;
    }
    return true;
  };

  useEffect(() => {
    setIsValidAddress(conditionNeed);
  }, [setIsValidAddress, conditionNeed]);

  const setCurrentActivity = (data: Activity) => dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  const setCurrentActivitySwitch = (data: Partial<CurrentActivitySwitch>) =>
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({ ...currentActivitySwitch, ...data }));

  const saveCurrentActivity = () => {
    const location = {
      address,
      latitude: Coords.lat ?? 0,
      longitude: Coords.lng ?? 0,
      postalCode: (postalCode as { postalCode: string }).postalCode || "",
    } as LocationType;
    setCurrentActivity({ ...currentActivity, location: location, googleUrl: '', myPosition: false, infoLine: '', metroStation: switchMetroBtn ? metroStation : '' } as Activity);
    setCurrentActivitySwitch({ switchMetroBtn, butLoc: 'Address', conditionNeedLoc: true });
  }

  const handleNextStep = () => {
    if (!validateConditionNeed()) return;
    setIsValidAddress(true);
    saveCurrentActivity();
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
  };

  const showErrorInHeader = (errorMessage: string) => {
    navigation.setOptions({
      headerTitle: () => (
        <Text style={{ fontSize: 20, color: 'white', fontWeight: 'bold', flexWrap: 'wrap', textAlign: 'center' }}>{errorMessage}</Text>
      ),
      headerStyle: { backgroundColor: 'red' },
      headerLeft: false,
    });
  };

      // Rendre 'handleNextStep()' déclenchable par le parent 
  const latestValidationRef = useRef<() => void>(() => null);
  latestValidationRef.current = handleNextStep;

  useEffect(() => {
    const id = 'CreateActivityAdresseDesktopScreen'; // même id que celui utilisé dans le parent
    register(id, () => latestValidationRef.current());
    return () => unregister(id);
  }, [register, unregister]);
  

  return (
    <View style={styles.container}>
      <View style={styles.addressAutoPicker}>
        <AddressAutoPickerActivity
              placeholder={adressePlaceholder}
              query={query}
              setQuery={(val) => setQuery(val as string)}
              selectedButtonRef={'Address'}
              address={address}
              setAddress={setAddress}
              handleAddressChange={handleAddressChange}
              setCoords={setCoords}
              setPostalCode={setPostalCode}
              addressRef={addressRef.current}
              setConditionNeed={setConditionNeed}
              setMyPositionGoogleUrl={() => {/*Todo*/}}  
              onPlaceSelected={(placeName, fullAddress) => {
                  const formatted = `${placeName}, ${fullAddress}`;
                  setAddress(formatted);
                  setQuery(formatted);
                  setConditionNeed(formatted.length > 0);
              }}
              // Ajout temporaire des props manquantes avec des valeurs neutres :
              googleUrl={{ url: '' }}
              setGoogleUrl={() => {/*Todo*/}}        
              googleUrlRef={{ url: '' }}
              handleGoogleUrlChange={() => {/*Todo*/}}                    
              isGoogleUrlResponseOnError={false}
              setIsGoogleUrlResponseOnError={() => {/*Todo*/}}  
              isNewAddress={isNewAddress}
              setIsNewAddress={setIsNewAddress}
              myPositionRef={false}
              myPositionGoogleUrl={{ url: '' }}
              cb={() => {/*Todo*/}}  
              validateGoogleUrl={() => false}
              error={error}
              errorContent=""
              validateConditionNeed={() => true}
              setError={() => {/*Todo*/}}    
              />

      </View>
      <View style={styles.map}>
          <Maps Coords={Coords} setMyPositionGoogleUrl={() => {/*Todo*/}} myPosition={{ current: false }} />   {/*TODO setMyPositionGoogleUrl*/}
      </View>

      <View style={[styles.switchBtn, {marginBottom: 0}]}>
        <Text style={styles.textPosbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonMeetingPoint}
        </Text>
        <SwitchBtn state={false} setState={() =>{setButLoc('My GPS Position')}} />
      </View>
      <Text style={styles.description}>(📍 {translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAllowsGPS})</Text>
      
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
      />*/}
    </View>
  );
};

export default CreateActivityAdresseDesktopScreen;
