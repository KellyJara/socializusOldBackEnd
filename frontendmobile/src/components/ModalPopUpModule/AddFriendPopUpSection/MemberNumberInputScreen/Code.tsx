import React from 'react';
import InputScreen from '../../../GeneralSection/InputScreenComponent/Code';
import IUser from '../../../../types/User/IUser';

interface MemberNumberInputScreenProps {
    icon?: React.ReactNode;
    currentUser: IUser;
    onClose: () => void;
}

const MemberNumberInputScreen:React.FC<MemberNumberInputScreenProps> = ({ icon, currentUser, onClose }) => {
    return (
        <InputScreen
            icon={icon}
            currentUser={currentUser}
            onClose={onClose}
            placeholder="000CJ"
            validationKey="memberId"
            initialValue=""
        />
    );
};

export default MemberNumberInputScreen;
