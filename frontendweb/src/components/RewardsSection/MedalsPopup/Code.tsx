// MedalsPopup.tsx
import React from 'react';
import {Modal, View, Text, Pressable, ScrollView, useWindowDimensions} from 'react-native';
import {Vectors} from '../../../constants/Vectors'; // Assure-toi que ce chemin est correct
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';
import StyleDesktop from './Styles/StyleDesktop'; // Importe les styles séparés
import StyleMobile from './Styles/StyleMobile';
import StyleTablet from './Styles/StyleTablet';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

interface MedalsPopupProps {
  isVisible: boolean;
  onClose: () => void;
}

// Données de médailles pour l'exemple
// Tu pourrais remplacer cela par les données réelles de l'utilisateur
const _medalsData = [
  {
    id: 'gold',
    title: 'Gold Star',
    description: '10 parrainages',
    image: Vectors.GoldSmallBorder, // Utilise les images de bordure comme dans VipBadges
    colorStyle: 'gold',
    unlocked: true,
    unlockedDate: '12/04/2025',
  },
  {
    id: 'ruby',
    title: 'Ruby Star',
    description: '20 parrainages',
    image: Vectors.RubySmallBorder,
    colorStyle: 'ruby',
    unlocked: false,
    unlockedDate: null,
  },
  {
    id: 'emerald',
    title: 'Emerald Star',
    description: '50 parrainages',
    image: Vectors.EmeraldSmallBorder,
    colorStyle: 'emerald',
    unlocked: false,
    unlockedDate: null,
  },
  {
    id: 'diamond',
    title: 'Diamond Star',
    description: '100 parrainages',
    image: Vectors.DiamandSmallBorder,
    colorStyle: 'diamond',
    unlocked: false,
    unlockedDate: null,
  },
  // Ajoute d'autres médailles ici
];

const MedalsPopup: React.FC<MedalsPopupProps> = ({isVisible, onClose}) => {
  // 🇫🇷 Récupération des traductions depuis le Redux store
  // 🇬🇧 Get translations from Redux store
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const isMobile = width < 468;
  const isTablet = width >= 468 && width < 1024; // Définition du breakpoint tablette
  // Si ce n'est ni mobile ni tablette, c'est desktop

  // Détermine le style à utiliser en fonction du mode
  let styles;
  if (isMobile) {
    styles = StyleMobile;
  } else if (isTablet) {
    styles = StyleTablet; // Applique les styles de la tablette
  } else {
    styles = StyleDesktop; // Applique les styles du desktop par défaut
  }
  // 🇫🇷 Hook de navigation
  // 🇬🇧 Navigation hook
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  // 🇫🇷 Composants séparateurs pour chaque type de badge
  // 🇬🇧 Separator components for each badge type
  const SeparatorG = () => <View style={styles.separatorG} />;
  const SeparatorR = () => <View style={styles.separatorR} />;
  const SeparatorE = () => <View style={styles.separatorE} />;
  const SeparatorD = () => <View style={styles.separatorD} />;

  return (
    <Modal animationType="slide" transparent={true} visible={isVisible} onRequestClose={onClose}>
      <View style={styles.container}>
        {/* 🇫🇷 Titre principal de la page */}
        {/* 🇬🇧 Main page title */}

        <View style={styles.titleContainer}>
          <Text style={styles.title}>{translations.JsonAchievementsPages.JsonVipBadgesScreen.JsonBecomeADonator}</Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ⭐ GOLD BADGE BUTTON */}
          <Pressable
            style={styles.button}
            onPress={() => {
              onClose();
              navigation.navigate('VipBadgeGold');
            }}>
            <View style={styles.buttonContainer}>
              <Vectors.GoldSmallBorder style={styles.imgBord} />
              <View style={styles.textContainer}>
                <Text style={styles.goldText}>{translations.JsonAchievementsPages.JsonGoldStar}</Text>
                <SeparatorG />
                <Text style={styles.goldText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.Json10Sponsorship}</Text>
              </View>
              <View style={{marginRight: '5%', marginLeft: '5%'}}>
                {/* 🇫🇷 Illustration ou médaille associée au badge GOLD */}
                {/* 🇬🇧 Illustration or medal associated with the GOLD badge */}
                <Vectors.VipBadges1 />
              </View>
            </View>
          </Pressable>

          {/* 💎 RUBY BADGE BUTTON */}
          <Pressable
            style={styles.button}
            onPress={() => {
              onClose();
              navigation.navigate('VipBadgeRuby');
            }}>
            <View style={styles.buttonContainer}>
              <Vectors.RubySmallBorder style={styles.imgBord} />
              <View style={styles.textContainer}>
                <Text style={styles.rubyText}>{translations.JsonAchievementsPages.JsonRubyStar}</Text>
                <SeparatorR />
                <Text style={styles.rubyText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.Json20Sponsorship}</Text>
              </View>
              <View style={{marginRight: '5%', marginLeft: '5%'}}>
                <Vectors.VipBadges2 />
              </View>
            </View>
          </Pressable>

          {/* 💚 EMERALD BADGE BUTTON */}
          <Pressable
            style={styles.button}
            onPress={() => {
              onClose();
              navigation.navigate('VipBadgeEmerald');
            }}>
            <View style={styles.buttonContainer}>
              <Vectors.EmeraldSmallBorder style={styles.imgBord} />
              <View style={styles.textContainer}>
                <Text style={styles.emeraldText}>{translations.JsonAchievementsPages.JsonEmeraldStar}</Text>
                <SeparatorE />
                <Text style={styles.emeraldText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.Json50Sponsorship}</Text>
              </View>
              <View style={{marginRight: '5%', marginLeft: '5%'}}>
                <Vectors.VipBadges3 />
              </View>
            </View>
          </Pressable>

          {/* 💠 DIAMOND BADGE BUTTON */}
          <Pressable
            style={styles.button}
            onPress={() => {
              onClose();
              navigation.navigate('VipBadgeDiamond');
            }}>
            <View style={styles.buttonContainer}>
              <Vectors.DiamandSmallBorder style={styles.imgBord} />
              <View style={styles.textContainer}>
                <Text style={styles.diamondText}>{translations.JsonAchievementsPages.JsonDiamondStar}</Text>
                <SeparatorD />
                <Text style={styles.diamondText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.Json100Sponsorship}</Text>
              </View>
              <View style={{marginRight: '5%', marginLeft: '5%'}}>
                <Vectors.VipBadges4 />
              </View>
            </View>
          </Pressable>
        </ScrollView>

        <Pressable style={[styles.button2, styles.buttonClose]} onPress={onClose}>
          <Text style={styles.textStyle}>Fermer</Text>
        </Pressable>
      </View>
    </Modal>
  );
};

export default MedalsPopup;
