// 🇫🇷 Affiche une carte d'un utilisateur du reseau avec son image de profil, son nom, sa ville, permet de naviguer vers son profil, de l'ajouter en ami et de like son profil. (FrameFigma022B)
// 🇬🇧 Display a user card from the network with their profile picture, name, and city; allow navigation to their profile, the option to add them as a friend, and to like their profile. (FrameFigma022B)
import React, {useState, useEffect} from 'react';
import { useNavigation, ParamListBase,  NavigationProp } from '@react-navigation/native';
import { View, Text, Platform, Image, Pressable } from 'react-native';
import {User} from '../../../redux/Features/Users/userTypes';
import { hostname } from '../../../../hostName/hostName';
import { Vectors } from "../../../constants/Vectors";
import ProfileMedal from '../../../components/ProfileSection/ProfileMedal/Code';
import AddFriendModal from '../../../components/ModalPopUpModule/ModalSection/AddFriendModal/Code';
import { CompleteProfileScreen } from "../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code";
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';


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

interface UserCardNetworkProps {
    user: User;
    isFriend: boolean;
}

const UserCardNetwork : React.FC<UserCardNetworkProps> = ({ user, isFriend }) => {

    const { user : currentUser } = useSelector((state: RootState) => state.user);

    const navigation:NavigationProp<ParamListBase> = useNavigation();

    // Image profile of the user
    const imageUrl = user.profile.mainProfileImageUrl
        ? user.profile.mainProfileImageUrl
        : `${hostname}/uploads/${user.profile.mainProfileImageUrl}`;

    const [userIsLiked, setUserIsLiked] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const toggleModal = () => setShowModal(!showModal);
    const [showCompleteModal, setShowCompleteModal] = useState(false);
    const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);

    // // Check if the user has completed their profile
    // function completeProfile(): boolean {
    //     return !!currentUser.dateOfBirth && (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
    // }
     // Check if the user has completed their profile
    function completeProfile(): boolean {
        return !!currentUser.profile.dateOfBirth && (!!currentUser.preferences.useMyBirthday || !!currentUser.preferences.useMyPhone || !!currentUser.preferences.useMyLastName)
    }

    // Show add friend modals
    const handleAddFriend = async () => {
        try {
            return completeProfile() ? toggleModal() : toggleCompleteModal();
        } catch (error) {
            console.error("Erreur lors de l'ajout des points :", error);
        }
    };

    const fetchLikeStatus = async () => {
        try {
            const liked = false;
            setUserIsLiked(liked);
        } catch (error) {
            console.error('Error fetching user like:', error);
        }
    };

    const toggleLike = async () => {
        setUserIsLiked(!userIsLiked);
    };

    // Format the city to show only the first 15 characters
    const formattedCity = user?.profile.city?.split(',')[0]?.trim().slice(0, 15);

    useEffect(() => {
        fetchLikeStatus();
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            fetchLikeStatus();  
        });
    
        return unsubscribe;
    }, [navigation, currentUser._id , user._id]);

    return (
        <>
            <Pressable onPress={() => navigation.navigate('ProfileScreen', { userId: user._id })}>
                <View style={styles.userContainer}>
                    <Image
                        source={{ uri: imageUrl }}
                        style={[styles.profileImage, isFriend ? styles.profileImageFriend : styles.profileImage]}
                    />
                    <View style={styles.profileMedal}>
                        <ProfileMedal 
                            role = {user.preferences.rolePremium} 
                            points={user.basicInfo.appPoints || 0} 
                            noOfSponsorships={user.social.sponsoredUsers?.length || 0} 
                            isAmbassador={false} 
                            size={40}
                        />
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>{user.basicInfo.pseudo}</Text>
                        <View style={{flexDirection: 'row', alignItems: 'center'}}>
                            <Vectors.MapsPinBlackAndWhite width={18} height={18}/>
                            <Text style={styles.userCity}>{formattedCity}</Text>
                        </View>
                    </View>
                    <View style={styles.InteractionContainer}>
                        {!isFriend &&
                            <Pressable onPress={handleAddFriend} style={styles.interactionAddFriend}>
                                <Vectors.ProfilesAddFriend width={18} height={18}/>  
                            </Pressable>
                        }
                        {userIsLiked ? (
                            <Pressable onPress={toggleLike} style={styles.interactionLike}>
                                <Vectors.UsersInteractionColorsHeartFilled width={18} height={18}/>
                            </Pressable>
                        ) : (
                            <Pressable onPress={toggleLike} style={styles.interactionLike}>
                                <Vectors.UsersInteractionColorsHeartEmpty width={18} height={18}/>  
                            </Pressable>
                        )}
                    </View>
                </View>
            </Pressable>
            <AddFriendModal visible={showModal} onClose={toggleModal} currentUser={user} />
            <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} />
        </>
    );
};

export default UserCardNetwork;
