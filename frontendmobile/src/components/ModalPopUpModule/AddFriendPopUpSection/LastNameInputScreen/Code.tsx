import React from 'react';
import InputScreen from '../../../GeneralSection/InputScreenComponent/Code';
import IUser from '../../../../types/User/IUser';

interface LastNameInputScreenProps {
    icon?: React.ReactNode;
    currentUser: IUser;
    onClose: () => void;
}

const LastNameInputScreen:React.FC<LastNameInputScreenProps>  = ({ icon, currentUser, onClose }) => {
    return (
        <InputScreen
            icon={icon}
            currentUser={currentUser}
            onClose={onClose}
            placeholder="Dubois"
            validationKey="lastName"
            initialValue=""
        />
    );
};

export default LastNameInputScreen;
