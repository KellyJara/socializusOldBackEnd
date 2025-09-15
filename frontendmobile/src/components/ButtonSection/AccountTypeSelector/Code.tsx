import React from 'react';
import { View, TouchableOpacity, Text} from 'react-native';
import { useSelector} from 'react-redux';
import { RootState } from '../../../redux/Store';
import Styles from './Styles/Android';

const getStyles = () => {
    return Styles;
}

interface AccountTypeSelectorProps {
  selectedAccountType: 'personal' | 'professional';
  onAccountTypeChange: (type: 'personal' | 'professional') => void;
}

const AccountTypeSelector: React.FC<AccountTypeSelectorProps> = ({
  selectedAccountType,
  onAccountTypeChange,
}
) => {
  const { translations } = useSelector((state: RootState) => state.language);
     const styles = getStyles();
     
  return (
    <View style={styles.compte}>
      <TouchableOpacity
        onPress={() => onAccountTypeChange('personal')}
        style={[
          styles.ButtonPerso,
          selectedAccountType === 'personal' && styles.ButtonSelected,
        ]}
      >
        <Text style={styles.textButtonPersoPro}>
          {translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonPersonal}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => onAccountTypeChange('professional')}
        style={[
          styles.ButtonPro,
          selectedAccountType === 'professional' && styles.ButtonSelected,
        ]}
      >
        <Text style={styles.textButtonPersoPro}>
          {translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonPro}
        </Text>
      </TouchableOpacity>
    </View>
  );
};



export default AccountTypeSelector;