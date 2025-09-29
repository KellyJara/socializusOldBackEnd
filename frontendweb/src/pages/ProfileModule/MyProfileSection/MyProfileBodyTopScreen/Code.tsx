// FR rend la partie supérieure de l'écran de profil utilisateur (FrameFigma071A)
// EN renders the top part of the user profile screen (FrameFigma071A)

import React from 'react';
import {View, ImageBackground, Text, TouchableOpacity, useWindowDimensions} from 'react-native';
import {Vectors} from '../../../../constants/Vectors';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {User} from '../../../../redux/Features/Users/userTypes';

// FR : Importation des fichiers de styles spécifiques pour chaque plateforme (Web)
// EN : Importing platform-specific style files (Web)

import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';

interface MyProfileTopScreenProps {
  userId?: string;
  user: User | null;
  status: boolean;
  profileOwner: User | null;
  navigation: {
    navigate: (_screen: string, _params: object) => void;
  };
}

// FR : Retourne les styles correspondants selon la plateforme utilisée (Web)
// EN : Returns the appropriate styles based on the platform (Web)

const getStyles = (isMobile: boolean) => {
  return isMobile ? StyleMobile : StyleDesktop;
};

const MyProfileTopScreen = ({profileOwner, navigation}: MyProfileTopScreenProps) => {
  // FR : Constantes et fonction utilitaire pour gérer les styles, récupérer les traductions, l'utilisateur actuel, initialiser les points et calculer l'âge.
  // EN : Constants and utility function to handle styles, retrieve translations, current user, initialize points, and calculate age.
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const styles = getStyles(isMobile);
  const {translations} = useSelector((state: RootState) => state.language);
  const {user} = useSelector((state: RootState) => state.user);

  return (
    <>
      <View style={styles.container}>
        <ImageBackground source={{uri: profileOwner?.profile.mainProfileImageUrl}} style={styles.profileImage}>
          <TouchableOpacity onPress={() => navigation.navigate('EditProfile', {userData: user})} style={styles.editButton}>
            <Vectors.ProfilesEdit />
            <Text style={[styles.editButtonText, !isMobile ? {fontSize: 10 * (width / 1024)} : {}]}>
              {translations.JsonProfilePages.JsonEditProfileScreen.JsonTitleEditProfile}
            </Text>
          </TouchableOpacity>
        </ImageBackground>
      </View>
    </>
  );
};

export default MyProfileTopScreen;
