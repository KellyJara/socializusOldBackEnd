// 🇫🇷 Composant affichant une médaille en fonction des points de l'utilisateur.(FrameFigma054B)
// 🇬🇧 Component displaying a medal based on the user's points.(FrameFigma054B)


// Import Modules
import React from 'react';

// Import Vectors
import { Vectors } from '../../../../constants/Vectors';

interface DiamondStarMedalsProps {
  points: number;
  width: number;
  height: number;
}

const DiamondStarMedals = ({ points, width, height }: DiamondStarMedalsProps) => {
  return (
    <>
      {points >= 0 && points <= 499 && <Vectors.Level1DiamondStar width={width} height={height} />}
      {points >= 500 && points <= 999 && <Vectors.Level2DiamondStar width={width} height={height} />}
      {points >= 1000 && points <= 1999 && <Vectors.Level3DiamondStar width={width} height={height} />}
      {points >= 2000 && points <= 4999 && <Vectors.Level4DiamondStar width={width} height={height} />}
      {points >= 5000 && points <= 9999 && <Vectors.Level5DiamondStar width={width} height={height} />}
      {points >= 10000 && points <= 49999 && <Vectors.Level6DiamondStar width={width} height={height}/>}
      {points >= 50000 && <Vectors.Level7DiamondStar width={width} height={height} />}
    </>
  )
}

export default DiamondStarMedals
