//🇫🇷 Cette page affiche l'étape 2 pour dupliquer une activité (FrameFigma032A,FrameFigma032B,FrameFigma032C)
//🇬🇧 This page displays the second step to duplicate an activity (FrameFigma032A,FrameFigma032B,FrameFigma032C)

// Import Modules
import React,{ useRef, useState } from 'react';
import { View, Platform, TouchableWithoutFeedback } from 'react-native';

// Import Components
import MyButtonPress from '../../../../components/ButtonSection/PressButton/Code';
import ProgressBar from '../../../../components/ProgressBarSection/Code';

// Import Types & Redux
import { DuplicateActivityLocationSectionProps } from '../../../../types/Activity/DuplicateActivityTypes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import ActivitiesSlice from '../../../../redux/Features/Activities/AtivitiesSlice';

// Import Des Différentes Pages
import DuplicateActivityAdresseScreen from './DuplicateActivityAdresseScreen/Code';
import DuplicateActivityGoogleMapsScreen from './DuplicateActivityGoogleMapsScreen/Code';
import DuplicateActivityOnlineScreen from './DuplicateActivityOnlineScreen/Code';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};
const styles = getStyles();

const DuplicateActivityLocationScreen = (props: DuplicateActivityLocationSectionProps) => {
  const dispatch = useDispatch();
  const { translations } = useSelector((state: RootState) => state.language);
  const { currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const [isError, setIsError] = useState<boolean>(false);
  
  const selectedButtonRef = useRef<string>(currentActivitySwitch.butLoc ?? 'Address');
  const resetHeader = () => {
        props.setHeaderTitle('');
        setTimeout(() => {
          setIsError(false);
          switch (selectedButtonRef.current) {
            case 'Address':
              props.setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityAddress);
              return;
            case 'Online':
              props.setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityOnline);
              return;              
            case 'with link Url':
              props.setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityWithGoogleMapsURL);
              return;
            default: // My GPS Position
              props.setHeaderTitle(translations.JsonDrawerNavMenu.JsonActivityWithGPSPosition);
              return;
          }
        }, 10);
  };

  const setButLoc = (butLoc: string) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
      ...currentActivitySwitch,
      butLoc,
      conditionNeedLoc: false,
    }));
    selectedButtonRef.current = butLoc;
  };

  const getScreen = () => {
      const screenProps = { ...props, setButLoc, setIsError};

      switch (selectedButtonRef.current) {
        case 'Address':
          return <DuplicateActivityAdresseScreen {...screenProps} />;
        case 'Online':
          return <DuplicateActivityOnlineScreen {...screenProps} />;
        default: // with link Url Ou My GPS Position
          return <DuplicateActivityGoogleMapsScreen {...screenProps} />;
      }
  }

  interface ButtonScreen {
    text : string, value1 : string, value2 ?: string
  }
  const buttonsScreen : ButtonScreen[] = [
    {text: translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAddress, value1: 'Address',},
    {text: translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonOnline, value1: 'Online',},
    {text: translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonGoogleMapsUrl, value1: 'with link Url', value2: 'My GPS Position',},
  ];

  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
    <View style={styles.container}>
         <ProgressBar currentStepIndex={1} />
      <View style={styles.btnContainer}>
      {buttonsScreen.map(({text, value1, value2}) => {
        const actif =  selectedButtonRef.current === value1 || selectedButtonRef.current === value2;

        return (
          <MyButtonPress
            key={value1} text={text}
            txtCol={actif ? 'white' : '#59C09B'} txtS={12} txtFW="500"
            w={104} h={32} bgC={actif ? '#59C09B' : 'white'} br={6} b={1} bC="#59C09B" pad={5}
            cb={() => (actif ? null : setButLoc(value1))}
          />
        )
      })}
      </View>

      {getScreen()}

    </View>
    </TouchableWithoutFeedback>
  );
};

export default DuplicateActivityLocationScreen;
