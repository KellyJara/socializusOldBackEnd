import React from 'react';
import InputScreen from '../../../GeneralSection/InputScreenComponent/Code';
import {User} from '../../../../redux/Features/Users/userTypes';

interface PhoneInputScreenProps {
    icon?: React.ReactNode;
    currentUser: User;
    onClose: () => void;
}

const PhoneInputScreen:React.FC<PhoneInputScreenProps> = ({ icon, currentUser, onClose }) => {
  return (
      <InputScreen
          icon={icon}
          currentUser={currentUser}
          onClose={onClose}
          placeholder="Enter your phone number"
          validationKey="phone"
          initialValue=""
          isPhone={true}
      />
  );
};

export default PhoneInputScreen;
