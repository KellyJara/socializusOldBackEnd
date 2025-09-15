// 🇫🇷 Composant affichant la médaille de profil en fonction du rôle, des points et du statut d'ambassadeur. (FrameFigma050)
// 🇬🇧 Component displaying the profile medal based on role, points, and ambassador status.(FrameFigma050)

// Import Modules
import React from 'react';
import { View, TouchableOpacity } from 'react-native'; // Ajout de TouchableOpacity

// Import Components
import NoStarMedals from '../../ProfileSection/ProfileMedal/NoStarMedals/Code';
import RubyStarMedals from '../../ProfileSection/ProfileMedal/RubyStartMedals/Code';
import GoldStarMedals from '../../ProfileSection/ProfileMedal/GoldStartMedals/Code';
import EmeraldStarMedals from '../../ProfileSection/ProfileMedal/EmeraldStartMedals/Code';
import DiamondStarMedals from '../../ProfileSection/ProfileMedal/DiamondStarMedals/Code';
import { Vectors } from '../../../constants/Vectors'; // Assure-toi que LeftArrow et RightArrow sont définis ici

// --- Type Definitions for Stars and Bases ---
type StarType = 'noStar' | 'rubyStar' | 'goldStar' | 'emeraldStar' | 'diamondStar';
type BaseType = 'noStar' | 'ruby' | 'gold' | 'emerald' | 'diamond';

interface RewardMedalProps {
    role?: 'basicUser' | 'noStarUser' | 'diamondStarUser' | 'emeraldStarUser' | 'rubyStarUser' | 'goldStarUser';
    points: number;
    noOfSponsorships?: number;
    isAmbassador?: boolean;
    size: number;
    // Props optionnelles pour les niveaux inférieurs/supérieurs (précédemment ajoutées)
    lowerLevelStar?: StarType;
    higherLevelStar?: StarType;
    lowerLevelBase?: BaseType;
    higherLevelBase?: BaseType;
    // Nouvelle prop pour activer l'affichage des niveaux adjacents calculés
    showAdjacentLevels?: boolean;
}

// Import Styles
// Make sure this path is correct for your project
import styles from "./Styles/Web";

// --- Helper Functions ---

// Maps a StarType string to its corresponding React component
const getStarComponent = (starType: StarType) => {
    switch (starType) {
        case 'diamondStar':
            return DiamondStarMedals;
        case 'emeraldStar':
            return EmeraldStarMedals;
        case 'rubyStar':
            return RubyStarMedals;
        case 'goldStar':
            return GoldStarMedals;
        case 'noStar': // Explicitly handle 'noStar' for consistency
        default:
            return NoStarMedals;
    }
};

// Maps a BaseType string to its corresponding Vector SVG component
const getBaseVector = (baseType: BaseType) => {
    switch (baseType) {
        case 'diamond':
            return Vectors.DiamondBase;
        case 'emerald':
            return Vectors.EmeraldBase;
        case 'ruby':
            return Vectors.RubyBase;
        case 'gold':
            return Vectors.GoldBase;
        case 'noStar': // Explicitly handle 'noStar' for consistency
        default:
            return Vectors.NoStarBase;
    }
};

// Determines the user's role based on sponsorships
const getRole = (noOfSponsorships: number): string => {
    return noOfSponsorships >= 100 ? 'diamondStarUser' :
        noOfSponsorships >= 50 ? 'emeraldStarUser' :
            noOfSponsorships >= 20 ? 'rubyStarUser' :
                noOfSponsorships >= 10 ? 'goldStarUser' : 'noStarUser'; // Default to 'noStarUser'
};

// --- ProfileMedal Component ---
const RewardMedal = ({
    role,
    noOfSponsorships,
    points,
    isAmbassador = false,
    size,
    lowerLevelStar,
    higherLevelStar,
    lowerLevelBase,
    higherLevelBase,
    showAdjacentLevels = false, // Default to false
}: RewardMedalProps) => {
    let calculatedRole: string = role || '';

    // Calculate role if not explicitly provided
    if (!calculatedRole && noOfSponsorships !== undefined) {
        calculatedRole = getRole(noOfSponsorships);
    }

    // NOUVEAU : État pour la médaille actuellement affichée
    // Initialise l'état avec la médaille calculée par défaut ou le rôle fourni
    const [currentDisplayedRole, setCurrentDisplayedRole] = React.useState<StarType>(
        (calculatedRole.replace('User', '') as StarType)
    );

    const sizeBase = typeof size === 'number' ? (size / 2) + 5 : 0;
    const marginTop = typeof size === 'number' ? -size * 0.4 : 0;

    // Ordered list of levels from lowest to highest
    const levels: StarType[] = ['noStar', 'goldStar', 'rubyStar', 'emeraldStar', 'diamondStar'];

    // Determine the index of the current displayed role
    const currentLevelIndex = levels.indexOf(currentDisplayedRole);

    // Get the previous and next level types
    const prevLevelType: StarType | undefined = currentLevelIndex > 0 ? levels[currentLevelIndex - 1] : undefined;
    const nextLevelType: StarType | undefined = currentLevelIndex < levels.length - 1 ? levels[currentLevelIndex + 1] : undefined;

    // Get the base types corresponding to prev and next star types
    const prevLevelBaseType: BaseType | undefined = prevLevelType ? (prevLevelType.replace('Star', '') as BaseType) : undefined;
    const nextLevelBaseType: BaseType | undefined = nextLevelType ? (nextLevelType.replace('Star', '') as BaseType) : undefined;

    // The main medal component determined by the currentDisplayedRole
    const MainMedalComponent = getStarComponent(currentDisplayedRole);

    // NOUVEAU : Fonction pour changer la médaille affichée
    const handleMedalChange = (newStarType: StarType) => {
        setCurrentDisplayedRole(newStarType);
    };

    // Renders an auxiliary star (higher or lower level) if specified
    const renderAuxiliaryStar = (starType: StarType | undefined, positionStyle: any, scaleFactor: number = 0.6) => {
        if (!starType) return null; // Render nothing if prop is not provided
        const Component = getStarComponent(starType);
        return (
            <TouchableOpacity
                style={positionStyle}
                onPress={() => handleMedalChange(starType)} // Rendre cliquable
                disabled={currentDisplayedRole === starType} // Désactiver si c'est la médaille déjà affichée
            >
                {/* Scale down the auxiliary star relative to the main one */}
                <Component points={points} width={size * scaleFactor} height={size * scaleFactor} />
            </TouchableOpacity>
        );
    };

    // Renders an auxiliary base (higher or lower level) if specified
    const renderAuxiliaryBase = (baseType: BaseType | undefined, positionStyle: any, scaleFactor: number = 0.6) => {
        if (!baseType) return null; // Render nothing if prop is not provided
        const Component = getBaseVector(baseType);
        return (
            <TouchableOpacity
                style={positionStyle}
                onPress={() => handleMedalChange(baseType.replace('Base', 'Star') as StarType)} // Adapter pour la conversion BaseType -> StarType
                disabled={currentDisplayedRole === (baseType.replace('Base', 'Star') as StarType)}
            >
                {/* Scale down the auxiliary base relative to the main one */}
                <Component width={sizeBase * scaleFactor} height={sizeBase * scaleFactor} resizeMode="contain" />
            </TouchableOpacity>
        );
    };

    // Renders the main base component (Ambassador or role-based)
    const renderMainBase = (currentRole: string, currentIsAmbassador: boolean, currentSize: number) => {
        if (currentIsAmbassador) {
            return <Vectors.AmbassadorBase width={currentSize} height={currentSize} resizeMode="contain" />;
        }
        const BaseComponent = getBaseVector(currentRole.replace('User', '') as BaseType); // Convert role string to BaseType
        return <BaseComponent width={currentSize} height={currentSize} />;
    };

    return (
        <View style={styles.container}>
            {/* Flèche Gauche (Précédent) */}
            {prevLevelType && (
                <TouchableOpacity onPress={() => handleMedalChange(prevLevelType)} style={styles.leftArrow}>
                    {/* Assure-toi d'avoir un composant LeftArrow dans Vectors */}
                    <Vectors.TriangleLeft width={30} height={30} />
                </TouchableOpacity>
            )}

            {/* Render Higher Level Star if provided manually (peuvent être cliquables ou non selon ton besoin) */}
            {renderAuxiliaryStar(higherLevelStar, styles.higherLevelStarPosition)}

            {/* Render Adjacent Higher Level Star if showAdjacentLevels is true */}
            {showAdjacentLevels && nextLevelType && (
                renderAuxiliaryStar(nextLevelType, styles.adjacentRightStarPosition, 0.5) // Plus petite et cliquable
            )}

            {/* Render Adjacent Lower Level Star if showAdjacentLevels is true */}
            {showAdjacentLevels && prevLevelType && (
                renderAuxiliaryStar(prevLevelType, styles.adjacentLeftStarPosition, 0.5) // Plus petite et cliquable
            )}

            {/* Main Medal Component */}
            <View style={{ marginBottom: marginTop }}>
                <MainMedalComponent points={points} width={size} height={size} />
            </View>

            {/* Render Higher Level Base if provided manually */}
            {renderAuxiliaryBase(higherLevelBase, styles.higherLevelBasePosition)}

            {/* Render Adjacent Higher Level Base if showAdjacentLevels is true */}
            {showAdjacentLevels && nextLevelBaseType && (
                renderAuxiliaryBase(nextLevelBaseType, styles.adjacentRightBasePosition, 0.5) // Plus petite et cliquable
            )}

            {/* Render Adjacent Lower Level Base if showAdjacentLevels is true */}
            {showAdjacentLevels && prevLevelBaseType && (
                renderAuxiliaryBase(prevLevelBaseType, styles.adjacentLeftBasePosition, 0.5) // Plus petite et cliquable
            )}

            {/* Main Base Component */}
            <View>
                {/* currentDisplayedRole est de type StarType, le convertir en string pour renderMainBase */}
                {renderMainBase(currentDisplayedRole.replace('Star', 'User'), isAmbassador, sizeBase)}
            </View>

            {/* Render Lower Level Base if provided manually */}
            {renderAuxiliaryBase(lowerLevelBase, styles.lowerLevelBasePosition)}

            {/* Render Lower Level Star if provided manually */}
            {renderAuxiliaryStar(lowerLevelStar, styles.lowerLevelStarPosition)}

            {/* Flèche Droite (Suivant) */}
            {nextLevelType && (
                <TouchableOpacity onPress={() => handleMedalChange(nextLevelType)} style={styles.rightArrow}>
                    {/* Assure-toi d'avoir un composant RightArrow dans Vectors */}
                    <Vectors.TriangleRight width={30} height={30} />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default RewardMedal;