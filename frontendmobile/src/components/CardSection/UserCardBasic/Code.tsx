// 🇫🇷 Affiche une carte utilisateur horizontale avec son image de profil, son nom, et permet de naviguer vers son profil.
// 🇬🇧 Displays a horizontal user card with their profile image, name, and allows navigation to their profile.


import React from 'react';
import { View, Text, Image, Platform, Pressable } from 'react-native';
import { hostname } from '../../../../hostName/hostName';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';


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


interface User {
    _id: string;
    profileImage: string;
    userName: string;
    sexe?: string;
}

interface UserCardHorizontalProps {
    user:  {
        user: User;
        hasMet: boolean;
        isFriend: boolean;
    }
    // prop1?: { [key: string]: boolean };
}

type RootStackParamList = {
    ProfileScreen: { userId: string };
};

type ProfileScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ProfileScreen'>;

const UserCardHorizontal: React.FC<UserCardHorizontalProps> = ({ user }) => {

    const { translations } = useSelector((state: RootState) => state.language);
    const t = translations.JsonUserCard

    if (!user) {
        return <Text>{t.JsonUserCardParagraph1}</Text>;
    }

    const navigation = useNavigation<ProfileScreenNavigationProp>();

    const imageUrl = user.user.profileImage
        ? user.user.profileImage
        : `${hostname}/uploads/${user.user.profileImage}`;

        

    return (
        <View style={styles.card}>
            <Pressable  onPress={() => navigation.navigate('ProfileScreen', { userId: user.user._id })}>
                {imageUrl && (
                    <Image
                        source={{ uri: imageUrl }}
                        style={[styles.profileImage, user.isFriend ? styles.profileImageFriend : styles.profileImage]}
                    />
                )}
            </Pressable>
            <Text style={user.user.sexe === "Male" ? styles.nameMale : styles.nameFemale}>
                {user.user.userName.length > 14 ? user.user.userName.substring(0, 11) + '...' : user.user.userName}
            </Text>
        </View>
    );
};

export default UserCardHorizontal;
