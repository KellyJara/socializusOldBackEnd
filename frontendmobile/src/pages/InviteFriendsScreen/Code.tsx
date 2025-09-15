import React, { useState, useEffect } from 'react';
import { Text, View, Platform, Share, TouchableOpacity, Linking} from 'react-native';
import { Vectors } from '../../constants/Vectors';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import { userServices } from '../../services/user/UserServices';
import Clipboard from '@react-native-clipboard/clipboard';
import Toast from 'react-native-toast-message';


// 🇫🇷 Import des styles spécifiques par plateforme
// 🇬🇧 Importing platform-specific styles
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

// 🇫🇷 Interface pour les props du composant InviteFriends
// 🇬🇧 Interface for the InviteFriends component props
interface InviteFriendsProps {
  route?: {
    params: {
      userId: string;
      userToken: string;
      activityTitle : string;
    };
  };
}
const InviteFriends = ({ route }: InviteFriendsProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const [sponsorshipCount, setSponsorshipCount] = useState<number | null>(null);
  const { user } = useSelector((state: RootState) => state.user);

  const userId = route?.params?.userId;
  const activityTitle = route?.params?.activityTitle;
  if (!userId) {
    console.error("❌ userId is missing");
    return <Text>Erreur : identifiant utilisateur manquant.</Text>;
  } 
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await userServices.getSponsorshipCount(user?._id);
        if (response && response.sponsorshipCount !== undefined) {
          setSponsorshipCount(response.sponsorshipCount);
        } else {
          console.error("❌ sponsorshipCount is missing in response");
        }
      } catch (error) {
        console.error("❌ Failed to fetch sponsorship count", error);
      }
    };

    if (userId) {
      fetchCount();
    }
  }, [userId]);

  // 🇫🇷 Fonction pour gérer le partage
  // 🇬🇧 Function to handle sharing
 const ShareButton = ({ label, Icon, onPress }: { label: string; Icon: React.ComponentType<{ width?: number; height?: number }>; onPress: () => void }) => (
  <TouchableOpacity style={styles.shareButton} onPress={onPress}>
    <Text style={styles.shareText}>{label}</Text>
    <Icon width={40} height={40} />
  </TouchableOpacity>
);

const handleCopyLink = async () => {
  try {
    const link = inviteLink;

    Clipboard.setString(link);

    Toast.show({
      type: 'success',
      text1: 'Lien copié',
      text2: '✅ Le lien d’invitation est dans le presse-papier',
    });

  } catch (error) {
    console.error('❌ Erreur lors du copiage du lien :', error);
    Toast.show({
      type: 'error',
      text1: 'Erreur',
      text2: 'Impossible de copier le lien.',
    });
  }
};

let inviteLink = `${translations.JsonInviteFriendsScreen.JsonInvitationMessage}${user?.memberId}`;
if(activityTitle !== undefined){
  inviteLink = inviteLink +"je t'invite à rejoindre l'acitivté:" + activityTitle;
}
const encodedLink = encodeURIComponent(inviteLink);

type SupportedPlatform = 'WhatsApp' | 'Messenger' | 'SMS' | 'Other';

const getPlatformUrls = (): Record<Exclude<SupportedPlatform, 'Other'>, string | null> => {

  return {
    WhatsApp: `whatsapp://send?text=${encodedLink}`,

    Messenger: Platform.OS === 'ios'
      ? `fb-messenger-share://?link=${encodedLink}`
      : `fb-messenger://share?link=${encodedLink}`,

    SMS: Platform.OS === 'ios'
      ? `sms:&body=${encodedLink}`
      : `sms:?body=${encodedLink}`,
  };
};

const handleShare = async (platform: SupportedPlatform) => {
  const urls = getPlatformUrls();

  if (platform !== 'Other') {
    const url = urls[platform];
    if (!url) return;

    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      Linking.openURL(url);
    } else {
      Toast.show({
        type: 'error',
        text1: `❌ ${platform} non installé`,
        text2: `🚫 Impossible d’ouvrir ${platform}.`,
      });
    }

    return;
  }

  // Fallback partage natif
  await Share.share({ message: inviteLink });
};





  return (
    <View style={styles.container}>
        
        {/* Logo et informations */}
        <View style={styles.logo}>
          <Vectors.Friendship width="100" height="100" />
        </View>

        {/* Compte des parrainages */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            {translations.JsonInviteFriendsScreen.JsonYouInvitedFriendsInTheApp.replace('{{count}}', String(sponsorshipCount ?? '...'))}
          </Text>
        </View>

        <View style={styles.ShareContainer}>
          {/* Code de parrainage */}
          <View style={styles.inviteCodeContainer}>
            <Text style={styles.inviteTxt}>
              {translations.JsonInviteFriendsScreen.JsonInviteFriendReferralCode}
            </Text>
            <Text style={styles.inviteCode}>
                ⭐{' '}{user?.memberId ? user.memberId : ''} ⭐
            </Text>
          </View>

          <View style={styles.ButtonContainer}>
            <ShareButton
              label={translations.JsonInviteFriendsScreen.JsonInviteWithLink}
              Icon={Vectors.Link}
              onPress={() => handleCopyLink()}
            />
            <ShareButton
              label={translations.JsonInviteFriendsScreen.JsonInviteTextMessage}
              Icon={Vectors.PhoneMsg}
              onPress={() => handleShare('SMS')}
            />
            <ShareButton
              label={translations.JsonInviteFriendsScreen.JsonInviteWhatsapp}
              Icon={Vectors.Whatsapp}
              onPress={() => handleShare('WhatsApp')}
            />
            <ShareButton
              label={translations.JsonInviteFriendsScreen.JsonInviteFacebook}
              Icon={Vectors.Messenger}
              onPress={() => handleShare('Messenger')}
            />
            <ShareButton
              label={translations.JsonInviteFriendsScreen.JsonInvite}
              Icon={Vectors.Share}
              onPress={() => handleShare('Other')}
            />

          </View>
        </View>


    </View>
  );
};

export default InviteFriends;
