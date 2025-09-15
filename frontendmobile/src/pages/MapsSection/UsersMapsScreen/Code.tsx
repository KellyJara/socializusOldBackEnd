//FR Il affiche une carte avec des utilisateurs en fonction de la plateforme utilisée (Web ou mobile)
//EN Displays a map with users based on the platform being used (Web or mobile).

import React from 'react';
import { ScrollView } from 'react-native';
import MapsMobileUser from './UsersMapMobile/Code';


const UsersMapsScreen = () => {

    return (
        <ScrollView>
            {/* Display the map with users */}
            <MapsMobileUser/>
        </ScrollView>
    );
};

export default UsersMapsScreen;
