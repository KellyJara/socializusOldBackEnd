import React from 'react';
import {
  ScrollView,
  Text,
  Pressable,
  View,
  Linking,
  useWindowDimensions, // Import useWindowDimensions for responsive design
} from 'react-native';

//🇫🇷 Importation des icônes //🇬🇧 Importing Icons
import PhoneIcon from '../../../../frontendmobile/src/assets/Vectors/Feedback/ContactPhone.svg';
import OrgaIcon from '../../../../frontendmobile/src/assets/Vectors/Feedback/ContactOrga.svg';
import BugIcon from '../../../../frontendmobile/src/assets/Vectors/Feedback/ContactBug.svg';
import SettingsContactUs from '../../../../frontendmobile/src/assets/Vectors/Settings/ContactUs.svg';

import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';

import StylesWeb from "./Styles/StyleDesktop"; 
import stylesMobile from "./Styles/StyleMobile";

//🇫🇷 Interface pour les données d'icônes //🇬🇧 Interface for icon data
interface IconData {
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  url: string;
  caption: string;
}

const ContactUsScreen = () => {
  //🇫🇷 Récupération des traductions depuis le store Redux //🇬🇧 Getting translations from Redux store
  const { translations } = useSelector((state: RootState) => state.language);

  //🇫🇷 Récupération de la largeur de la fenêtre pour la réactivité //🇬🇧 Getting window width for responsiveness
  const { width } = useWindowDimensions();
  //🇫🇷 Détermination si l'affichage est mobile (largeur inférieure à 768px) //🇬🇧 Determine if the view is mobile (width less than 768px)
  const isMobile = width <= 768;

  //🇫🇷 Sélection conditionnelle des styles en fonction de la largeur de l'écran //🇬🇧 Conditionally select styles based on screen width
  const styles = isMobile ? stylesMobile : StylesWeb;

  //🇫🇷 Préparation des données pour les icônes de contact avec les URL et les légendes
  //🇬🇧 Preparing data for contact Icons with URLs and captions
  const iconData: IconData[] = [
    { Icon: PhoneIcon, url: 'https://chat.whatsapp.com/LCy2cTDrQ1SC9fwtjMm7XZ', caption: translations.JsonContactScreen.JsonPicture },
    { Icon: OrgaIcon, url: 'https://chat.whatsapp.com/KtR79S8Obfs3WTPTIBsoCm', caption: translations.JsonContactScreen.JsonOrganizer },
    { Icon: BugIcon, url: 'https://chat.whatsapp.com/ELTWw58icvs6BAujghGg0R', caption: translations.JsonContactScreen.JsonBug },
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
        <View style={styles.titleContact}>
          <SettingsContactUs style={styles.Vectorstyle} />
          <Text style={styles.contactTitleText} >{translations.JsonDrawerNavMenu.JsonContactUs}</Text>
        </View>
        <View style={styles.textViewContainer}>
          {/* 🇫🇷 Affichage des messages principaux de contact //🇬🇧 Displaying main contact messages */}
          <Text style={styles.text}>{translations.JsonContactScreen.JsonWhatsappOrPhoneContactMessage}</Text>
          <Text style={styles.text}>{translations.JsonContactScreen.JsonWhatsappDifferentContactMessage}</Text>

          {/* 🇫🇷 Mise en page des icônes de contact //🇬🇧 Layout for contact Icons */}
          <View style={styles.iconContainer}>{iconData.map(({ Icon, url, caption }) => renderIcon(Icon, url, caption))}</View>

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
