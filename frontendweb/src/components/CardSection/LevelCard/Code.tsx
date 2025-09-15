// LevelCard.tsx
import React from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import { RootState } from '../../../redux/Store';
import { useSelector } from 'react-redux';
import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';

interface LevelCardProps {
  title: string;
  imageSource:  React.ElementType; // Use ImageSourcePropType if you prefer for stricter typing
  requiredSponsorships: number;
  userSponsorships: number;
  unlockedDate?: string; // Optional for locked levels
}

const LevelCard: React.FC<LevelCardProps> = ({
  title,
  imageSource: SvgImageComponent,
  requiredSponsorships,
  userSponsorships,
  unlockedDate,
}) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { width } = useWindowDimensions();
  const isMobile = width <= 768;
  const styles = isMobile ? StyleMobile : StyleDesktop;
  const isUnlocked = userSponsorships >= requiredSponsorships;
  const sponsorshipsDifference = isUnlocked
    ? `${requiredSponsorships} ${translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipCompleted}`
    : `${requiredSponsorships - userSponsorships} ${translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}`;

  const statusText = isUnlocked
    ? `${translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonLevelUnlocked}`
    : `${translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonPrivilegesLocked}`;

  let specificTitleColorStyle = null;
  let specificBorderColor = styles.levelCard.borderColor; // Couleur de bordure par défaut
  let specificBorderWidth = styles.levelCard.borderWidth; // Épaisseur de bordure par défaut

  if (isUnlocked) {
    switch (title) {
      case translations.JsonAchievementsPages.JsonGoldStar:
        specificTitleColorStyle = styles.levelCardGold;
        specificBorderColor = styles.levelCardGold.color; // Utilisez la couleur du texte comme couleur de bordure
        specificBorderWidth = 3; // Bordure plus épaisse pour les débloqués
        break;
      case translations.JsonAchievementsPages.JsonRubyStar:
        specificTitleColorStyle = styles.levelCardRuby;
        specificBorderColor = styles.levelCardRuby.color;
        specificBorderWidth = 3;
        break;
      case translations.JsonAchievementsPages.JsonEmeraldStar:
        specificTitleColorStyle = styles.levelCardEmerald;
        specificBorderColor = styles.levelCardEmerald.color;
        specificBorderWidth = 3;
        break;
      case translations.JsonAchievementsPages.JsonDiamondStar :
        specificTitleColorStyle = styles.levelCardDiamond;
        specificBorderColor = styles.levelCardDiamond.color;
        specificBorderWidth = 3;
        break;
      default:
        // Si aucun match, utilise les styles par défaut de levelCard (bordure fine, couleur normale)
        specificTitleColorStyle = null;
        specificBorderColor = styles.levelCard.borderColor;
        specificBorderWidth = styles.levelCard.borderWidth;
    }
      } else {
    // Si verrouillé, utilisez les styles de lockedLevelCard pour la bordure
    specificBorderColor = styles.lockedLevelCard.borderColor || styles.levelCard.borderColor; // Fallback au cas où lockedLevelCard.borderColor n'est pas défini
    specificBorderWidth = styles.lockedLevelCard.borderWidth || styles.levelCard.borderWidth;
  }

  // Combinaison des styles pour la carte principale
  const cardStyle = [
    styles.levelCard,
    { borderColor: specificBorderColor, borderWidth: specificBorderWidth }, // Applique la bordure dynamique
    !isUnlocked && styles.lockedLevelCard, // Applique l'opacité si verrouillé
  ];

  // Combinaison des styles pour le titre
  const titleStyle = [
    styles.levelCardTitle,
    !isUnlocked && styles.lockedLevelCardTitle, // Applique le gris si verrouillé
    specificTitleColorStyle, // Applique la couleur spécifique si débloqué
  ];
  const infoStyle = isUnlocked ? styles.levelCardInfo : [styles.levelCardInfo, styles.lockedLevelCardInfo];
  const statusStyle = isUnlocked ? styles.levelCardStatus : [styles.levelCardStatus, styles.lockedLevelCardStatus];

  return (
    <View style={cardStyle}>
      <Text style={titleStyle}>{title}</Text>
      <SvgImageComponent style={styles.levelCardImage} />
      <Text style={infoStyle}>{sponsorshipsDifference}</Text>
      {isUnlocked && unlockedDate && <Text style={styles.levelCardDate}>{unlockedDate}</Text>}
      <Text style={statusStyle}>{statusText}</Text>
    </View>
  );
};

export default LevelCard;