// 🇫🇷 Ce composant affiche soit la station de métro, soit le code postal, en fonction des informations disponibles. (FrameFigma032A)
// 🇬🇧 This component displays either the metro station or the postal code, depending on the available information. (FrameFigma032A)


import React from 'react';
import { View, Text } from 'react-native';

//import Vectors
import { Vectors } from '../../../constants/Vectors';

// Import Styles
import styles from "./Styles/Web";

interface MetroOrPostalDisplayComponentProps {
    metroStation: string;
    postal: string;
}

const MetroOrPostalDisplayComponent: React.FC<MetroOrPostalDisplayComponentProps> = ({ metroStation, postal }) => {
    return (
        <>
            {metroStation ?
                <View style={styles.containerMetroStation}>
                    <View>
                        <Vectors.Metro width={50} height={50} />
                    </View>
                    <Text style={styles.textMetroStation}>{metroStation}</Text>
                </View>
                :
                <View style={styles.containerPostal}>
                    <View>
                        <Vectors.MapsPinGoogleMaps width={50} height={50} />
                    </View>
                    <Text style={styles.textPostal}>{postal}</Text>
                </View>
            }
        </>
    );
};

export default MetroOrPostalDisplayComponent;
