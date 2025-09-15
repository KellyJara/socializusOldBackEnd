// 🇫🇷 Affiche une carte d'ami avec son image de profil, son nom, sa ville et permet de naviguer vers son profil. (FrameFigma022C)
// 🇬🇧 Displays a friend card with their profile image, name, city, and allows navigation to their profile. (FrameFigma022C)

import React from 'react';
import { View, Text, Image, Pressable, Platform } from 'react-native';
import { useNavigation, ParamListBase,  NavigationProp } from '@react-navigation/native';
import { hostname } from '../../../../hostName/hostName';
import ProfileMedal from '../../ProfileSection/ProfileMedal/Code';
import { Vectors } from "../../../constants/Vectors";
import IUser from '../../../types/User/IUser';

//import des reduxs
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

// Import styles based on platform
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

// Define navigation params interface
interface NavigationParams {
  userId: string;
}

interface UserCardFriendProps {
  user: IUser;
}

const UserCardFriend= ({ user }:UserCardFriendProps) => {
  const navigation:NavigationProp<ParamListBase> = useNavigation();

  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonUserCard
  
  if (!user) {
    return <Text>{t.JsonUserCardParagraph1}</Text>;
  }

  const imageUrl = user.profileImage ? user.profileImage : `${hostname}/uploads/${user.profileImage}`;

  const handleMemberPress = () => {
    // Type assertion for navigation params
    navigation.navigate('ProfileScreen', { userId: user._id } as NavigationParams);
  };

  const formattedCity = user?.city?.split(',')[0]?.trim();

  return (
    <Pressable style={styles.cardContainer} onPress={handleMemberPress}>
      <Image source={{ uri: imageUrl }} style={styles.profileImage} />
      <View style={styles.profileMedal}>
        <ProfileMedal 
          role = {user.rolePremium}
          points={user.appPoints || 0} 
          noOfSponsorships={user.sponsoredUsers?.length || 0} 
          isAmbassador={false}
          size={40}
        />
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.nameContainer}>
          <Text style={styles.nameText}>{user.userName}</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Vectors.MapsPinBlackAndWhite width={18} height={18}/>
          <Text style={styles.cityText}>{formattedCity}</Text>
        </View>
      </View>
      <Vectors.RightArrowGrey style={styles.arrowImage} />
    </Pressable>
  );
};

export default UserCardFriend;
