import React from 'react';
import InputScreen from '../../../GeneralSection/InputScreenComponent/Code';
import {User} from '../../../../redux/Features/Users/userTypes';

interface EmailInputScreenProps {
    icon?: React.ReactNode;
    currentUser: User;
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
