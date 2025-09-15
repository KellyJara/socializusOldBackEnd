// 🇫🇷 Affiche une carte utilisateur avec son image de profil, son nom, son statut, et permet de liker/déliker l'utilisateur, ainsi que de naviguer vers son profil.(FrameFigma041)(FrameFigma022A)
// 🇬🇧 Displays a user card with their profile image, name, status, allows liking/unliking the user, and navigating to their profile.(FrameFigma041)(FrameFigma022A)

import React from 'react';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import { View, Text, Pressable, ImageBackground, ViewStyle, TextStyle, ImageStyle, Platform } from 'react-native';
import ProfileMedal from '../../ProfileSection/ProfileMedal/Code';
import UserLikeButton from '../../ButtonSection/UserLikeButton/Code';

//import des reduxs
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';


// import styles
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

interface UserCardProps {
  userCard: {
    rolePremium: "basicUser" | "noStarUser" | "diamondStarUser" | "emeraldStarUser" | "rubyStarUser" | "goldStarUser" | undefined;
    _id: string;
    profileImage: string;
    status: string;
    firstName: string;
    userName: string;
    city?: string;
    useMyBirthday?: boolean;
    age?: number;
    appPoints: number;
    sponsoredUsers?: string[];
  };
}

const UserCard: React.FC<UserCardProps> = ({ userCard }) => {
  
  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonUserCard

  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const { user } = useSelector((state: RootState) => state.user);
  const isOnline = userCard._id === user._id ? 'online' : userCard.status === 'online';

  if (!userCard) {
    return <Text>{t.JsonUserCardParagraph1}</Text>;
  }

  const imageUrl = userCard.profileImage;

  const handleMemberPress = () => {
    navigation.navigate('ProfileScreen', { userId: userCard._id, status: isOnline });
  };

  const cityArray = userCard.city?.split(',');
  const city = cityArray && cityArray.length >= 2 ? cityArray[cityArray.length - 2].trim() : '';

  return (
    <ImageBackground source={{ uri: imageUrl }} style={styles.profileImageContainer as ImageStyle}>
      <Pressable style={styles.card as ViewStyle} onPress={handleMemberPress} key={isOnline ? 'online' : 'offline'}>
        <View style={styles.rowIcon as ViewStyle}>
          <View style={styles.iconAchive as ViewStyle}>
          <ProfileMedal role = {userCard.rolePremium} points={userCard.appPoints} noOfSponsorships={userCard.sponsoredUsers?.length || 0} isAmbassador={false} size={24}/>
          </View>
          {isOnline && <View style={styles.statusOnline as ViewStyle} />}
        </View>
        <View style={styles.rowInfo as ViewStyle}>
          <View>
            <Text style={styles.textWhite as TextStyle}>{userCard.userName}</Text>
            {userCard.useMyBirthday && userCard.age !== undefined && (
              <Text style={styles.textWhiteSmall as TextStyle}>{userCard.age} years </Text>
            )}
            <Text style={styles.textWhiteSmall as TextStyle}>{city.length > 16 ? city.slice(0, 16) + '...' : city}</Text>
          </View>
        <UserLikeButton profileOwnerId={userCard._id} styles={{ likeButton: styles.likeButton }} />
        </View>
      </Pressable>
    </ImageBackground>
  );
};



export default UserCard;
