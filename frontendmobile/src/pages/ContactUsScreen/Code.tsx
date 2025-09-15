//🇫🇷 Page de contact (FrameFigma90)
//🇬🇧 ContactUs Screen (FrameFigma90)

import React from 'react';
import {
  ScrollView,
  Text,
  Pressable,
  View,
  Platform,
  Linking, //🇫🇷 Importer Linking pour les liens externes //🇬🇧 Import Linking for external links
} from 'react-native';

//🇫🇷 Importation des icônes et des styles //🇬🇧 Importing Vectors and styles
import PhoneIcon from '../../assets/Vectors/Feedback/ContactPhone.svg';
import OrgaIcon from '../../assets/Vectors/Feedback/ContactOrga.svg';
import BugIcon from '../../assets/Vectors/Feedback/ContactBug.svg';
import DiscordIcon from '../../assets/Vectors/SocialNetworks/Discord.svg';
import TelegramIcon from '../../assets/Vectors/SocialNetworks/Telegram.svg';
import FacebookIcon from '../../assets/Vectors/SocialNetworks/Facebook.svg';

import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';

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

interface IconData {
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  url: string;
  caption: string;
}

const ContactUsScreen = () => {
  const {translations}=useSelector((state: RootState)=>state.language);


  //🇫🇷 Préparation des données pour les icônes de contact avec les URL et les légendes
  //🇬🇧 Preparing data for contact Vectors with URLs and captions
  const iconData: IconData[] = [
    {Icon: PhoneIcon, url: 'https://chat.whatsapp.com/LCy2cTDrQ1SC9fwtjMm7XZ', caption: translations.JsonContactScreen.JsonPicture},
    {Icon: OrgaIcon, url: 'https://chat.whatsapp.com/KtR79S8Obfs3WTPTIBsoCm', caption: translations.JsonContactScreen.JsonOrganizer},
    {Icon: BugIcon, url: 'https://chat.whatsapp.com/ELTWw58icvs6BAujghGg0R', caption: translations.JsonContactScreen.JsonBug},
    {Icon: DiscordIcon, url: 'https://discord.gg/bJsFfG7ntU', caption: 'Discord'},
    {Icon: TelegramIcon, url: 'https://t.me/joinchat/KtR79S8Obfs3WTPTIBsoCm', caption: 'Telegram'},
    {Icon: FacebookIcon, url: 'https://www.facebook.com/socializus', caption: 'Facebook'},
  ];

  //🇫🇷 Fonction pour générer chaque icône et son sous-titre //🇬🇧 Function to generate each icon and its caption
  const renderIcon = (Icon: React.FC<React.SVGProps<SVGSVGElement>>, url: string, caption: string) => (
    <View style={styles.iconWithCaption}>
      <Pressable onPress={() => Linking.openURL(url)}>
        <Icon width={50} height={50} />
      </Pressable>
      <Text style={styles.iconCaption}>{caption}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollViewContainer}>
        <View style={styles.textViewContainer}>
          {/* 🇫🇷 Affichage des messages principaux de contact //🇬🇧 Displaying main contact messages */}
          <Text style={styles.text}>{translations.JsonContactScreen.JsonWhatsappOrPhoneContactMessage}</Text>
          <Text style={styles.text}>{translations.JsonContactScreen.JsonWhatsappDifferentContactMessage}</Text>

          {/* 🇫🇷 Mise en page des icônes de contact //🇬🇧 Layout for contact Vectors */}
          <View style={styles.iconContainer}>{iconData.map(({Icon, url, caption}) => renderIcon(Icon, url, caption))}</View>

          {/* 🇫🇷 Informations sur le contact téléphonique //🇬🇧 Phone contact information */}
          <View style={styles.phoneNumber}>
            <Text style={styles.text}>{translations.JsonContactScreen.JsonPhoneTax}</Text>
            <Text style={styles.text}>{translations.JsonContactScreen.JsonPhone}</Text>
            <Text style={styles.text}>{translations.JsonContactScreen.JsonPhoneServiceDetailsMessage}</Text>
            <Text style={styles.text}>{translations.JsonContactScreen.JsonThanks}</Text>
            <Text style={styles.text}>{translations.JsonContactScreen.JsonSocializusTeam}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ContactUsScreen;
