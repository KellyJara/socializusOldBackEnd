// 🇫🇷 Composant affichant la médaille de profil en fonction du rôle, des points et du statut d'ambassadeur. (FrameFigma050)
// 🇬🇧 Component displaying the profile medal based on role, points, and ambassador status.(FrameFigma050)


// Import Modules
import React from 'react';

// Import Components
import NoStarMedals from './NoStarMedals/Code';
import RubyStarMedals from './RubyStartMedals/Code';
import GoldStarMedals from './GoldStartMedals/Code';
import EmeraldStarMedals from './EmeraldStartMedals/Code';
import DiamondStarMedals from './DiamondStarMedals/Code';
import { Vectors } from '../../../constants/Vectors';
import { View, Platform } from 'react-native';

interface ProfileMedalProps {
    role?: 'basicUser' | 'noStarUser' | 'diamondStarUser' | 'emeraldStarUser' | 'rubyStarUser' | 'goldStarUser';
    points: number;
    noOfSponsorships?: number;
    isAmbassador?: boolean;
    size: number,
}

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


const getRole = (noOfSponsorships: number): string => {
    return noOfSponsorships >= 100 ? 'diamondUser' :
        noOfSponsorships >= 50 ? 'emeraldUser' :
            noOfSponsorships >= 20 ? 'rubyUser' :
                noOfSponsorships >= 10 ? 'goldUser' : 'basicUser';
}

const ProfileMedal = ({ role, noOfSponsorships, points, isAmbassador = false, size }: ProfileMedalProps) => {
    let calculatedRole: string = role || '';

    if (!calculatedRole && noOfSponsorships !== undefined) {
        calculatedRole = getRole(noOfSponsorships);
    }
    
    const sizeBase = typeof size === 'number' ? (size / 2) + 5 : 0;
    const marginTop = typeof size === 'number' ? -size * 0.4 : 0; // 🇫🇷 Style dynamique pour ajuster l'espacement entre les ailes et les bases - 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Dynamic styling to adjust wing spacing
    
    // 🇫🇷 Choisit le composant des médailles selon le rôle - 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Choose the medal component according to role
    // 🇬🇧 Choose the medal component according to role - 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Choose the medal component according to role
    const MedalComponent = () => {
        switch (calculatedRole) {
            case 'diamondStarUser':
                return <DiamondStarMedals points={points} width={size} height={size}/>;
            case 'emeraldStarUser':
                return <EmeraldStarMedals points={points} width={size} height={size}/>;
            case 'rubyStarUser':
                return <RubyStarMedals points={points} width={size} height={size}/>;
            case 'goldStarUser':
                return <GoldStarMedals points={points} width={size} height={size}/>;
            default:
                return <NoStarMedals points={points} width={size} height={size}/>;
        }
    };

    const renderBase = (calculatedRole: string, isAmbassador: boolean, size: number) => {
        if (isAmbassador) {
            return <Vectors.AmbassadorBase width={size} height={size} resizeMode="contain"/>; 
        }
    
        // 🇫🇷 Retourne une base différente selon le rôle - 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Returns a different base depending on the role
        // 🇬🇧 Choose the medal component according to role - 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Choose the medal component according to role
          switch (calculatedRole) {
            case 'diamondUser':
                return <Vectors.DiamondBase width={size} height={size}  resizeMode= "contain" />;
            case 'emeraldUser':
                return <Vectors.EmeraldBase width={size} height={size}  resizeMode= "contain" />;
            case 'rubyUser':
                return <Vectors.RubyBase width={size} height={size}  resizeMode= "contain" />;
            case 'goldUser':
                return <Vectors.GoldBase width={size} height={size}  resizeMode= "contain" />;
            default:
                return <Vectors.NoStarBase width={size} height={size} resizeMode= "contain" />;
        }
    };
    
    return (
        <View style={styles.container}>
            <View style={{ marginBottom: marginTop }}>
                <MedalComponent/>
            </View>
            <View>
                {renderBase(calculatedRole, isAmbassador, sizeBase)}
            </View>
        </View>
    );
};



export default ProfileMedal;
