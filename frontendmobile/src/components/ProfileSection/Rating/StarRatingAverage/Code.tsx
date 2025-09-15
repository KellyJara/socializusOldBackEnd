// 🇫🇷 Composant permettant d'afficher la note moyenne sous forme d'étoiles, avec des étoiles pleines, moitié et vides.
// 🇬🇧 Component to display the average rating as stars, with full, half, and empty stars.


import React from "react";
import { View,  Platform} from 'react-native';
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


interface StarRatingAverageProps{
    ratings: number[];
    width?: number;
    height?: number;
}

const StarRatingAverage: React.FC<StarRatingAverageProps> =({ ratings, width = 24, height=24}) =>{
    const totalRatings = ratings.length;
    const averageRating = totalRatings > 0 ? ratings.reduce((sum: number, rating: number) => sum + rating, 0)/ totalRatings :0;

    const fullStars = Math.floor(averageRating);
    const halfStar = averageRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1:0);

    return(
        <View style={styles.container}>
            {[...Array(fullStars)].map((_,index) => (
                <Vectors.ProfileStar key={`full-${index}`} width={width} height={height}/>
            ))}
            {halfStar && <Vectors.ProfileStarHalf width={width} height={height}/>}
            {[...Array(emptyStars)].map((_,index) => (
                <Vectors.ProfileStaro key={`full-${index}`} width={width} height={height}/>
            ))}
        </View>
    )
}

export default StarRatingAverage;