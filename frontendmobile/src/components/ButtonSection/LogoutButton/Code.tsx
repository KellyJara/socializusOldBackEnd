// 🇫🇷 Button De deconnexion (FrameFigma100A)
// 🇬🇧 A button for deconnexion (FrameFigma100A)

import React, {useState} from 'react';
import {
  Modal,
  Platform,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import Vectors from '../../../constants/Vectors';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
// Import Styles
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

const LogoutButton: React.FC<{style?: TextStyle}> = ({style}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const [showModal, setShowModal] = useState(false);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const dispatch = useDispatch();
  const logout = () => {
    console.log('start login out');
    dispatch({type: 'RESET_APP'});
  };

  const handleLogout = async () => {
    try {
      //const token = await AsyncStorage.getItem('userToken');
      //const tokenExpiryTime = await AsyncStorage.getItem('tokenExpiryTime');
      //const currentTime = new Date().getTime();
      logout();
      localStorage.clear();
      navigation.navigate('Home');
    } catch (error) {
      console.error(
        'Erreur lors de la déconnexion : ',
        error instanceof Error ? error.message : 'Unknown error',
      );
    } finally {
      setShowModal(false);
    }
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => setShowModal(true)}
        style={styles.logoutButton as ViewStyle}>
        <Vectors.GeneralColorsLogOut />
        <View style={styles.ItemText}>
          <Text style={[styles.ItemText as TextStyle, style]}>
            {translations.JsonDrawerNavMenu.JsonLogout}
          </Text>
        </View>
      </TouchableOpacity>
      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}>
        <View style={styles.modal as ViewStyle}>
          <View style={styles.modalContent as ViewStyle}>
            <Text style={styles.modalText as TextStyle}>
              {
                translations.JsonDrawerNavMenu.JsonPopupMessage
                  .JsonTitleComfirmation
              }
            </Text>
            <TouchableOpacity
              style={styles.modalButton as ViewStyle}
              onPress={handleLogout}>
              <Text style={styles.modalButtonText as TextStyle}>
                {translations.JsonDrawerNavMenu.JsonPopupMessage.JsonYesButton}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalButton as ViewStyle}
              onPress={() => setShowModal(false)}>
              <Text style={styles.modalButtonText as TextStyle}>
                {translations.JsonDrawerNavMenu.JsonPopupMessage.JsonNoButton}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default LogoutButton;
