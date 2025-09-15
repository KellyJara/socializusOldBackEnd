// Import Modules
import React from 'react';

// Import Vectors
import { Vectors } from '../../../../constants/Vectors';

interface RubyStarMedalsProps {
  points: number;
  width: number;
  height: number;
}

const RubyStarMedals = ({points, width, height}: RubyStarMedalsProps) => {
  return (
    <>
      {points >= 0 && points <= 499 && <Vectors.Level1RubyStar width={width} height={height} />}
      {points >= 500 && points <= 999 && <Vectors.Level2RubyStar width={width} height={height} />}
      {points >= 1000 && points <= 1999 && <Vectors.Level3RubyStar width={width} height={height} />}
      {points >= 2000 && points <= 4999 && <Vectors.Level4RubyStar width={width} height={height} />}
      {points >= 5000 && points <= 9999 && <Vectors.Level5RubyStar width={width} height={height} />}
      {points >= 10000 && points <= 49999 && <Vectors.Level6RubyStar width={width} height={height} />}
      {points >= 50000 && <Vectors.Level7RubyStar width={width} height={height} />}
    </>
  )
}

export default RubyStarMedals
