// 🇫🇷 Composant affichant une médaille en or en fonction des points de l'utilisateur.(FrameFigma050)
// 🇬🇧 Component displaying a gold medal based on the user's points.(FrameFigma050)


// Import Modules
import React from 'react';

// Import Vectors
import { Vectors } from '../../../../constants/Vectors';

interface GoldStarMedalsProps {
  points: number;
  width: number;
  height: number;
}

const GoldStarMedals = ({points, width, height}: GoldStarMedalsProps) => {
  return (
    <>
      {points >= 0 && points <= 499 && <Vectors.Level1GoldStar width={width} height={height} />}
      {points >= 500 && points <= 999 && <Vectors.Level2GoldStar width={width} height={height} />}
      {points >= 1000 && points <= 1999 && <Vectors.Level3GoldStar width={width} height={height} />}
      {points >= 2000 && points <= 4999 && <Vectors.Level4GoldStar width={width} height={height} />}
      {points >= 5000 && points <= 9999 && <Vectors.Level5GoldStar width={width} height={height} />}
      {points >= 10000 && points <= 49999 && <Vectors.Level6GoldStar width={width} height={height} />}
      {points >= 50000 && <Vectors.Level7GoldStar width={width} height={height} />}
    </>
  )
}

export default GoldStarMedals
