import React, {useState, useEffect, ReactNode} from 'react';
import {View, TouchableOpacity, useWindowDimensions} from 'react-native';
import {useNavigation, CommonActions, ParamListBase, NavigationProp} from '@react-navigation/native';
import {Vectors} from '../../../constants/Vectors';
import AsyncStorage from '@react-native-async-storage/async-storage';

import EditMainInformation from './EditMainInformation/Code';
//import EditSecretInformation from './EditSecretInformation/Code';
import EditPublicInformation from './EditPublicInformation/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {desktopStyles} from './StyleLarge'; // Import des styles
import {styles} from './StyleSmall'; // Import des styles pour mobile
import DrawerWeb from '../../..//components/DrawerNavigator/DrawerWeb/Code';

interface EditProfileNavigatorProps {
  route?: {
    params: {
      currentStep?: number;
    };
  };
  fromSettings?: boolean;
}

const EditProfileNavigator: React.FC<EditProfileNavigatorProps> = ({route = undefined, fromSettings}) => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {translations} = useSelector((state: RootState) => state.language);
  const currentStep = route?.params?.currentStep || 1;
  const [step, setStep] = useState<number>(currentStep);
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;

  /**
   * 🇬🇧 Handles the cancel action by clearing form data from AsyncStorage and navigating back.
   * 🇫🇷 Gère l'action d'annulation en effaçant les données du formulaire d'AsyncStorage et en revenant en arrière.
   */
  const handleCancel = async () => {
    try {
      await AsyncStorage.removeItem('profileData1');
      await AsyncStorage.removeItem('profileData2');
      await AsyncStorage.removeItem('profileData3');
    } catch (error) {
      console.error('Failed to remove form data from AsyncStorage', error);
    }
    navigation.dispatch(CommonActions.goBack());
  };

  /**
   * 🇬🇧 Advances to the next step in the profile editing process.
   * 🇫🇷 Passe à l'étape suivante du processus de modification du profil.
   */
  const onNextStep = () => {
    if (step < 2) {
      setStep(step + 1);
    }
  };

  const onPrevStep = () => {
    setStep(step - 1);
  };

  /**
   * 🇬🇧 Returns the header left component based on the current step.
   * 🇫🇷 Retourne le composant de gauche de l'en-tête en fonction de l'étape actuelle.
   */
  const headerLeft = () => {
    if (step === 1) {
      return (
        <TouchableOpacity onPress={handleCancel} style={{marginLeft: 15}}>
          <Vectors.Exit />
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity onPress={() => setStep(step - 1)} style={{marginLeft: 15}}>
          <Vectors.LeftArrow />
        </TouchableOpacity>
      );
    }
  };

  // 🇬🇧 Set the title based on the current step.
  // 🇫🇷 Définir le titre en fonction de l'étape actuelle.
  const title =
    step !== 2
      ? translations.JsonProfilePages.JsonEditProfileScreen.JsonTitleEditProfile
      : translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonSecret +
        ' ' +
        translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonInfo;

  // Options du header
  const headerOptions = {
    headerLeft: headerLeft as unknown as () => ReactNode, // Fix the type issue
    title,
    headerStyle: {backgroundColor: '#59C09B'},
    headerTintColor: 'white',
    headerTitleStyle: {fontWeight: 'bold', fontSize: 20},
  };

  /**
   * 🇬🇧 Updates the navigation options when the component mounts or the header options change.
   * 🇫🇷 Met à jour les options de navigation lorsque le composant est monté ou lorsque les options de l'en-tête changent.
   */
  useEffect(() => {
    navigation.setOptions(headerOptions);
  }, [navigation, headerOptions]);

  // Composants pour chaque étape
  const stepComponents: Record<number, React.JSX.Element> = {
    //here balbablazlb
    1: <EditMainInformation onNextStep={onNextStep} />,
    2: <EditPublicInformation onPrevStep={onPrevStep} />,

  };

  return (
    <View style={styles.container}>
      {!isMobile ? (
        <View style={desktopStyles.containerDesktop}>
          {/* Drawer à gauche */}

          {!fromSettings || fromSettings === undefined ? (
            <View style={desktopStyles.drawerContainer}>
              <DrawerWeb />
            </View>
          ) : null}

          {stepComponents[step]}
        </View>
      ) : (
        stepComponents[step]
      )}
    </View>
  );
};

export default EditProfileNavigator;
