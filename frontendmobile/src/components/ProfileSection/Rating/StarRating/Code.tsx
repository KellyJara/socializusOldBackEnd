// 🇫🇷 Composant interactif permettant aux utilisateurs de sélectionner une note en étoiles. (FrameFigma050)
// 🇬🇧 Interactive component allowing users to select a star rating.(FrameFigma050)


import React, {useState} from "react";
import { View, TouchableOpacity, Platform} from 'react-native';
import { Vectors } from "../../../../constants/Vectors";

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

const StarRating = ({ onRatingChange, height=24, width=24}:{ onRatingChange: (_rating: number) => void, width: number, height: number}) => {

	const [rating, setRating] = useState<number>(0); // (FR) Etat de la note - (EN) Note status

	// (FR) Permet la modification de la note - (EN) Enables note modification
	const handleStarPress = (starValue: number) => {
		setRating(starValue);
		onRatingChange(starValue)
		console.log(`Note sélectionnée: ${starValue}`);
	};

	return (
		<View style={styles.container}>
			{[1,2,3,4,5].map((starValue) => (
				<TouchableOpacity key={starValue} onPress={() => handleStarPress(starValue)}>
					{starValue <= rating ? (
						<Vectors.ProfileStar width={width} height={height} />
					) : (
						<Vectors.ProfileStaro width={width} height={height} />
					)}
				</TouchableOpacity>
			))}
		</View>
	);
};

export default StarRating;