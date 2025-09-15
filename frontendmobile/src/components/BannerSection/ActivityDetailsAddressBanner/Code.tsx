// 🇫🇷 Ce composant affiche une bannière avec les détails de l'adresse d'une activité, incluant l'adresse et éventuellement une carte interactive. (FrameFigma042)
// 🇬🇧 This component displays a banner with activity address details, including the address and potentially an interactive map. (FrameFigma042)


import React from 'react';

// Composants de base React Native 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Basic React Native components 🇺🇸
// Composants de base React Native 🇫🇷
// Grundlegende React Native-Komponenten 🇩🇪
// Основные компоненты React Native 🇷🇺
// Componenti React Native di base 🇮🇹
// مكونات React Native الأساسية 🇦🇪
import { View, Text, Platform, Modal, Pressable } from 'react-native';

// Constantes de vecteurs 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Vector constants 🇺🇸
// Constantes de vecteurs 🇫🇷
// Vektorkonstanten 🇩🇪
// Константы векторов 🇷🇺
// Costanti vettoriali 🇮🇹
// ثوابت المتجهات 🇦🇪
import { Vectors } from '../../../constants/Vectors';

// Toast pour les notifications 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Toast for notifications 🇺🇸
// Toast pour les notifications 🇫🇷
// Toast für Benachrichtigungen 🇩🇪
// Toast для уведомлений 🇷🇺
// Toast notifiche 🇮🇹
// Toast للإشعارات 🇦🇪

import JoinOrCopyModal from '../../../components/ModalPopUpModule/ModalSection/ActivityDetailsOnlineJoinOrCopyPopup/Code';

// Styles spécifiques à la plateforme (Web ou Mobile) 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Platform-specific styles (Web or Mobile) 🇺🇸
// Styles spécifiques à la plateforme (Web ou Mobile) 🇫🇷
// Plattformspezifische Stile (Web oder Mobile) 🇩🇪
// Стили, специфичные для платформы (Web или Mobile) 🇷🇺
// Stili specifici della piattaforma (Web o Mobile) 🇮🇹
// أنماط خاصة بالنظام الأساسي (ويب أو جوال) 🇦🇪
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

// Gestion d'état Redux 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Redux state management 🇺🇸
// Gestion d'état Redux 🇫🇷
// Redux-Zustandsverwaltung 🇩🇪
// Управление состоянием Redux 🇷🇺
// Gestione dello stato Redux 🇮🇹
// إدارة حالة Redux 🇦🇪

import { Button } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
// Define the type for the props
interface ActivityDetailsAddressBannerProps {
    address?: string;
    postal?: string;
    infoLine?: string;
    participate?: boolean;
}

const ActivityDetailsAddressBannerComponent: React.FC<ActivityDetailsAddressBannerProps> = ({ address, postal, infoLine, participate=false }) => {

    //import permettant de faire la translation
    const {translations}=useSelector((state: RootState)=>state.language);

    const [showCopyOrJoin, setShowCopyOrJoin] = React.useState(false);

    return (
        <View style={styles.container}>

          <Modal
            visible={showCopyOrJoin}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setShowCopyOrJoin(false)}
          >
            <Pressable 
                style={{flex: 1}}
                onPress={() => setShowCopyOrJoin(false)}
            >
              <JoinOrCopyModal 
                  activityLink={infoLine ?? ""}
                  onClose={() => setShowCopyOrJoin(false)}
              />
            </Pressable>
         </Modal>
        
          {address ? ( // Affichage de l'adresse si elle est disponible dans le cas d'une activité physique
            <View style={styles.adressContainer}>
                <View style={styles.pinIconContainer}><Vectors.MapsPinGoogleMaps /></View>
                <View style={styles.locationContainer}>
                    <Text style={styles.locationText}>{address}</Text>
                    <Text style={styles.locationText}>{postal}</Text>
                </View>
            </View>
          ) : // Dans le cas où c'est une activité en ligne
          <Button onPress={() => setShowCopyOrJoin(true)} disabled={!participate}>
            <View style={participate ? styles.buttonContainer : styles.adressContainer}>
                {participate ? <View style={styles.iconContainer}><Vectors.LinkActivityOnline /></View> : <Vectors.LinkActivityOnline />}
                <View style={styles.locationContainer}>
                    <Text style={participate ? [styles.locationText, {color: 'black'}] : [styles.locationText, {color: 'gray'}]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenClickHereButton}</Text>
                </View>
            </View>
          </Button>}
        </View>
    );
};

export default ActivityDetailsAddressBannerComponent;
