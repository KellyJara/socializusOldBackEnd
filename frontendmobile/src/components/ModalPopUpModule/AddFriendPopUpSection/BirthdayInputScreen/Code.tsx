import React from 'react';
import InputScreen from '../../../GeneralSection/InputScreenComponent/Code';
import IUser from '../../../../types/User/IUser';

interface BirthdayInputScreenProps {
    icon?: React.ReactNode;
    currentUser: IUser;
    onClose: () => void;
}

const BirthdayInputScreen: React.FC<BirthdayInputScreenProps> = ({ icon, currentUser, onClose }) => {
    return (
        <InputScreen
            icon={icon}
            currentUser={currentUser}
            onClose={onClose}
            placeholder="Enter your birthday"
            validationKey="dateOfBirth"
            initialValue=""
            isDate={true}
        />
    );
};

export default BirthdayInputScreen;
