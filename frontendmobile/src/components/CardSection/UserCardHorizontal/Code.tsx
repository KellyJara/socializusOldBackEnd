// 🇫🇷 Affiche une carte utilisateur avec son image de profil, son nom, son email et un bouton switch pour une action spécifique.
// 🇬🇧 Displays a user card with their profile image, name, email, and a switch button for a specific action.


// Import Modules
import React from "react";
import { View, Text, Image, Platform, ViewStyle, ImageStyle } from "react-native";
import { hostname } from '../../../../hostName/hostName';

// Import Components
import SwitchBtn from "../../ButtonSection/SwitchButton/Code";

// Import Styles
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
    userId: string;
    profileImage: string;
    firstName: string;
    lastName: string;
    email: string;
}

interface UserCardHorizontalProps {
    user: User;
    prop1: boolean;
    prop2: (_state: boolean) => void;
}

const UserCardHorizontal: React.FC<UserCardHorizontalProps> = ({ user, prop1, prop2 }) => {

    // Ensure a valid URL before attempting to load the image
    const imageUrl = user.profileImage ? user.profileImage : `${hostname}/uploads/${user.profileImage}`;

    return (
        <View style={styles.card as ViewStyle}>
            <View style={styles.detailsContainer as ViewStyle}>
                {imageUrl ? (
                    <Image style={styles.profileImage as ImageStyle} source={{ uri: imageUrl }} />
                ) : null}
                <View>
                    <Text>
                        {user.firstName} {user.lastName}
                    </Text>
                    <Text>{user.email}</Text>
                </View>
            </View>
            <View>
                <SwitchBtn state={prop1} setState={prop2} />
            </View>
        </View>
    )
};

export default UserCardHorizontal;
