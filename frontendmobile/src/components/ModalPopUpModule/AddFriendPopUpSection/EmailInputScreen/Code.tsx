import React from 'react';
import InputScreen from '../../../GeneralSection/InputScreenComponent/Code';
import IUser from '../../../../types/User/IUser';

interface EmailInputScreenProps {
    icon?: React.ReactNode;
    currentUser: IUser;
    onClose: () => void;
}

const EmailInputScreen:React.FC<EmailInputScreenProps>  = ({ icon, currentUser, onClose }) => {
    return (
        <InputScreen
            icon={icon}
            currentUser={currentUser}
            onClose={onClose}
            placeholder="usernameexample@gmail.com"
            validationKey="email"
            initialValue=""
        />
    );
};

export default EmailInputScreen;
