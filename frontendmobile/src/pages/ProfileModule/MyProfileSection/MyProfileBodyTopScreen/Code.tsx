// FR rend la partie supérieure de l'écran de profil utilisateur (FrameFigma071A)
// EN renders the top part of the user profile screen (FrameFigma071A)

import React, { useState , useEffect} from 'react';
import {View, ImageBackground, Text, TouchableOpacity, Platform} from 'react-native';
import {Vectors} from '../../../../constants/Vectors';
import ProfileMedal from '../../../../components/ProfileSection/ProfileMedal/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import {User} from '../../../../redux/Features/Users/userTypes';
import OrganizerRating from '../../../../components/ProfileSection/Rating/OrganizerRate/OrganizerRating';


// FR : Importation des fichiers de styles spécifiques pour chaque plateforme (Web, Android, iOS)
// EN : Importing platform-specific style files (Web, Android, iOS)


import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";


interface MyProfileTopScreenProps {
  userId?: string;
  user: User;
  status: boolean;
  profileOwner: User;
  navigation: {
    navigate: (_screen: string, _params: object) => void;
  };
}

// FR : Retourne les styles correspondants selon la plateforme utilisée (Web, iOS ou Android)
// EN : Returns the appropriate styles based on the platform (Web, iOS, or Android)

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};



const MyProfileTopScreen = ({ profileOwner, navigation }:MyProfileTopScreenProps) => {


  // FR : Constantes et fonction utilitaire pour gérer les styles, récupérer les traductions, l'utilisateur actuel, initialiser les points et calculer l'âge.
// EN : Constants and utility function to handle styles, retrieve translations, current user, initialize points, and calculate age.

    const styles = getStyles();
    const {translations}=useSelector((state: RootState)=>state.language);
    const { user } = useSelector((state: RootState) => state.user);
    const [appPoints, setAppPoints] = useState<number>(user.basicInfo.appPoints ?? 0);
    const calculYears = (dateOfBirth: string): number => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };


  // FR : Met à jour le state `appPoints` chaque fois que les points de l'utilisateur changent dans le store Redux.
// EN : Updates the `appPoints` state whenever the user's points change in the Redux store.

  useEffect(() => {
    setAppPoints(user.basicInfo.appPoints ?? 0);
  }, [user.basicInfo.appPoints]);

  const adressArray = profileOwner?.profile.city?.split(',');

  return (
    <View style={styles.container}>
      <ImageBackground source={{uri: profileOwner?.profile.mainProfileImageUrl}} style={styles.profileImage}>
        <TouchableOpacity onPress={() => navigation.navigate('EditProfile', {userData: user})} style={styles.editButton}>
          <Vectors.ProfilesEdit/>
          <Text style={styles.editButtonText}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonTitleEditProfile}</Text>
        </TouchableOpacity>
      </ImageBackground>
      <View style={styles.cupIconContainer}>
        <View style={styles.cupIcon}>
          <ProfileMedal
              role={
                profileOwner?.preferences.rolePremium === 'diamondStarUser' ? 'diamondStarUser' :
                profileOwner?.preferences.rolePremium === 'emeraldStarUser' ? 'emeraldStarUser' :
                profileOwner?.preferences.rolePremium === 'rubyStarUser' ? 'rubyStarUser' :
                profileOwner?.preferences.rolePremium === 'goldStarUser' ? 'goldStarUser' :
                'noStarUser'
              }
              points={appPoints}
              isAmbassador={false} 
              size={54}
            />
        </View>
        <Text style={styles.pointsTextBelowCup}>
          {appPoints} {translations.JsonProfilePages.JsonMyProfileScreen.JsonPoints}
        </Text>
      </View>
      <View style={styles.infosContainer}>
        <Text style={styles.info}>{translations.JsonContactScreen.JsonOrganizer}:</Text>
        <OrganizerRating rating={5}/>
        <Text style={styles.info}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonReliability}: -------------</Text>
      </View>
      <View style={styles.separator}/>
      <View style={styles.infosContainer2}>
  <Text style={styles.userName} numberOfLines={1}>{profileOwner?.basicInfo.pseudo}</Text>
  {profileOwner?.preferences.useMyAge && profileOwner?.profile.dateOfBirth && (
    <Text style={styles.info2Text}>
      {calculYears(profileOwner?.profile.dateOfBirth)} {translations.JsonProfilePages.JsonMyProfileScreen.JsonYears}
    </Text>
  )}
  <View style={styles.infosCityRow}>
    <Vectors.PinBlackAndWhite width={24} height={24} />

    {/* FR Faire en sorte de toujours afficher la ville
        EN Make sure to always display the city */}
    {adressArray && adressArray.length <= 2 ?
      <Text>{adressArray[0]}</Text> : 
    (adressArray && adressArray.length == 3 ? 
      <Text>{adressArray[1]}</Text> : 
      <Text>{adressArray && adressArray[2]}</Text>)}

  </View>
</View>
    </View>
  );
};

export default MyProfileTopScreen;

