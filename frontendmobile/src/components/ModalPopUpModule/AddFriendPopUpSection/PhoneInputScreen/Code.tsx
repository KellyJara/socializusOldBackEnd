import React from 'react';
import InputScreen from '../../../GeneralSection/InputScreenComponent/Code';
import IUser from '../../../../types/User/IUser';

interface PhoneInputScreenProps {
    icon?: React.ReactNode;
    currentUser: IUser;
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
