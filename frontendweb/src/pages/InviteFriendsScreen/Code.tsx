// FR Page indiquant le numéro de parrainage et les différents moyens d'inviter des amis (FrameFigma062)
// EN Page displaying the referral number and various ways to invite friends (FrameFigma062)
import React, { useState, useEffect } from 'react';
import { Text, View, Share, TouchableOpacity, Linking, Platform, useWindowDimensions } from 'react-native';
import { Vectors } from '../../constants/Vectors';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import { userServices } from '../../services/user/UserServices';
import Toast from 'react-native-toast-message';
import DrawerWeb from '../../components/DrawerNavigator/DrawerWeb/Code';
import WhiteUpperTabBar from '../../navigation/TopNavigator/Code';

import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';
import StyleTablet from './Styles/StyleTablet';

interface InviteFriendsProps {
  route?: {
    params: {
      userId: string;
      userToken: string;
    };
  };
}

const InviteFriends = ({ route }: InviteFriendsProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const [sponsorshipCount, setSponsorshipCount] = useState<number | null>(null);
  const { user } = useSelector((state: RootState) => state.user);

  const { width } = useWindowDimensions();
  const isMobile = width < 468;
  const isTablet = width >= 468 && width < 1024;
  const isDesktop = width > 1024;
  let styles;
  if (isMobile) {
    styles = StyleMobile;
  } else if (isTablet) {
    styles = StyleTablet;
  } else {
    styles = StyleDesktop;
  }

  const userId = route?.params?.userId;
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

  // Nouveau composant de bouton de partage pour les icônes rondes
  const ShareRoundButton = ({ Icon, onPress }: { Icon: React.FC<any>; onPress: () => void }) => (
    <TouchableOpacity style={styles.shareRoundButton} onPress={onPress}>
      <Icon width={50} height={50} />
    </TouchableOpacity>
  );

  const handleCopyLink = async () => {
    try {
      const link = inviteLink;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(link);
      } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = link;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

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

  const inviteLink = `${translations.JsonInviteFriendsScreen.JsonInvitationMessage}${user?.basicInfo.memberId}`;
  const encodedLink = encodeURIComponent(inviteLink);

  type SupportedPlatform = 'WhatsApp' | 'Messenger' | 'SMS' | 'Other';

  const getPlatformUrls = (): Record<Exclude<SupportedPlatform, 'Other'>, string | null> => {
    const isMobileWeb = /Mobi|Android/i.test(navigator.userAgent);
    if (Platform.OS === 'web') {
      return {
        WhatsApp: `https://wa.me/?text=${encodedLink}`,
        Messenger: `https://www.facebook.com/dialog/send?link=${encodedLink}`,
        SMS: isMobileWeb ? `sms:?body=${encodedLink}` : null,
      };
    } else {
      return {
        WhatsApp: `whatsapp://send?text=${encodedLink}`,
        Messenger: `fb-messenger://share?link=${encodedLink}`,
        SMS: `sms:?body=${encodedLink}`,
      };
    }
  };

  const handleShare = async (platform: SupportedPlatform) => {
    const urls = getPlatformUrls();

    if (Platform.OS === 'web') {
      if (platform === 'SMS' && !/Mobi|Android/i.test(navigator.userAgent)) {
        Toast.show({
          type: 'error',
          text1: '❌ Non fonctionnel',
          text2: '🚫 Le partage par SMS n’est pas supporté sur le web.',
        });
        return;
      }
      if (platform !== 'Other') {
        const url = urls[platform];
        if (url) window.open(url);
      } else {
        await Share.share({ message: inviteLink });
      }
      return;
    }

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

    await Share.share({ message: inviteLink });
  };

  return (
    <View  style={styles.container}>
      {isDesktop ? (
        // Version Desktop
        <View style={StyleDesktop.rowContainer}>
          <View style={StyleDesktop.drawerContainer}>
            <DrawerWeb />
          </View>

          <View style={StyleDesktop.rightContentContainer}>
            <WhiteUpperTabBar />

            {/* Contenu de la page InviteFriends */}
            <View style={styles.contentContainer}>
              <View style={styles.logo}>
                <Vectors.Friendship width="200" height="200" />
              </View>

              <View style={styles.titleContainer}>
                <Text style={styles.title}>
                  {translations.JsonInviteFriendsScreen.JsonYouInvitedFriendsInTheApp.replace('{{count}}', String(sponsorshipCount ?? '...'))}
                </Text>
              </View>

              <View style={styles.ShareContainer}>
                {/* Code de parrainage agrandi */}
                <View style={styles.inviteCodeBackground}>
                  <Text style={styles.inviteTxt}>
                    {translations.JsonInviteFriendsScreen.JsonInviteFriendReferralCode}
                  </Text>
                  <Text style={styles.inviteCode}>
                    ⭐{' '}{user?.basicInfo.memberId ? user.basicInfo.memberId : ''} ⭐
                  </Text>
                </View>

                {/* Boutons de partage en icônes rondes */}
                <View style={styles.ButtonContainerRound}>
                  <ShareRoundButton Icon={Vectors.Link} onPress={() => handleCopyLink()} />
                  <ShareRoundButton Icon={Vectors.Whatsapp} onPress={() => handleShare('WhatsApp')} />
                  <ShareRoundButton Icon={Vectors.Messenger} onPress={() => handleShare('Messenger')} />
                  <View style={styles.IconPhone}><ShareRoundButton Icon={Vectors.PhoneMsg} onPress={() => handleShare('SMS')} /></View>
                  <View style={styles.IconOther}><ShareRoundButton Icon={Vectors.Share} onPress={() => handleShare('Other')} /></View>
                </View>
              </View>
            </View>
          </View>
        </View>
      ) : (
        // Version Mobile - Contenu mis à jour
        <View >
          <View style={styles.logo}>
            <Vectors.Friendship width="150" height="150" />
          </View>

          <View style={styles.titleContainer}>
            <Text style={styles.title}>
              {translations.JsonInviteFriendsScreen.JsonYouInvitedFriendsInTheApp.replace('{{count}}', String(sponsorshipCount ?? '...'))}
            </Text>
          </View>

          <View style={styles.ShareContainer}>
            {/* Code de parrainage agrandi */}
            <View style={styles.inviteCodeBackground}>
              <Text style={styles.inviteTxt}>
                {translations.JsonInviteFriendsScreen.JsonInviteFriendReferralCode}
              </Text>
              <Text style={styles.inviteCode}>
                ⭐{' '}{user?.basicInfo.memberId ? user.basicInfo.memberId : ''} ⭐
              </Text>
            </View>

            {/* Boutons de partage en icônes rondes */}
            <View style={styles.ButtonContainerRound}>
              <ShareRoundButton Icon={Vectors.Link} onPress={() => handleCopyLink()} />
              <ShareRoundButton Icon={Vectors.Whatsapp} onPress={() => handleShare('WhatsApp')} />
              <ShareRoundButton Icon={Vectors.Messenger} onPress={() => handleShare('Messenger')} />
              <ShareRoundButton Icon={Vectors.PhoneMsg} onPress={() => handleShare('SMS')} />
              <ShareRoundButton Icon={Vectors.Share} onPress={() => handleShare('Other')} />
              </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default InviteFriends;