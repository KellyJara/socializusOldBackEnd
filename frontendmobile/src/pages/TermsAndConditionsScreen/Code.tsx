// Fr afficher les termes et conditions à l'utilisateur (FrameFigma004)
// En show terms and conditions to user (FigmaFrame004)

import { View, Text } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux/Store';

const TermsAndConditionsScreen = () => {
    const { translations } = useSelector((state: RootState) => state.language);

  return (
    <View>
      <Text>{translations.JsonSettingsScreen.JsonTermsOfSales}</Text>
    </View>
  )
}

export default TermsAndConditionsScreen