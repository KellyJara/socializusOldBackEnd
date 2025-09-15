//GB, The following compoenent own the responsability to build up the naviagtion header of the current message screen
//FR,  Le composant suivant est chargé de construire l'en-tête de navigation de l'écran du message en cours

import React, {useState} from 'react';
import {View, Image, Text, TouchableOpacity, Platform} from 'react-native';

import stylesAndroid from './styles/Android';
import stylesIOS from './styles/IOS';

import Vectors from '../../../constants/Vectors';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

const OptionsMenu = ({isActivity}: {isActivity: boolean}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  return (
    <View
      style={{
        position: 'absolute',
        right: 0,
        top: 4,
        borderRadius: 5,
        width: 200,
        backgroundColor: 'rgb(89, 192, 155)',
        paddingLeft: 10,
      }}>
      <TouchableOpacity
        style={{padding: 10}}
        onPress={() => console.log('Afficher le profil')}>
        {isActivity ? (
          <Text
            style={{
              color: 'white',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
            }}>
            {translations.JsonPrivateChatScreen.JsonPopupDisplayActivity}
          </Text>
        ) : (
          <Text
            style={{
              color: 'white',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
            }}>
            {translations.JsonPrivateChatScreen.JsonPopupDisplayProfile}
          </Text>
        )}
      </TouchableOpacity>
      <TouchableOpacity
        style={{padding: 10}}
        onPress={() => console.log('Notifications en silencieux')}>
        <Text
          style={{
            color: 'white',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
          }}>
          {translations.JsonPrivateChatScreen.JsonPopupSilentNotifications}
        </Text>
      </TouchableOpacity>
      {isActivity ? null : (
        <>
          <TouchableOpacity
            style={{padding: 10}}
            onPress={() => console.log('Signaler')}>
            <Text
              style={{
                color: 'white',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
              }}>
              {translations.JsonPrivateChatScreen.JsonPopupReport}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{padding: 10}}
            onPress={() => console.log('Bloquer')}>
            <Text
              style={{
                color: 'white',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
              }}>
              {translations.JsonPrivateChatScreen.JsonPopupBlock}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{padding: 10}}
            onPress={() => console.log('Effacer le contenu')}>
            <Text
              style={{
                color: 'white',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
              }}>
              {translations.JsonPrivateChatScreen.JsonPopupClearContent}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const ChatNavigationHeader = () => {
  const styles = Platform.OS === 'android' ? stylesAndroid : stylesIOS;
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);

  return (
    <View>
      <View style={styles.customizedHeader}>
        <View style={styles.receiverContainer}>
          <Image
            source={{
              uri: '',
            }}
            style={styles.image}
          />
          <Text style={styles.receiverName}>
            Receiver
          </Text>
        </View>
        <View style={styles.optionsButton}>
          <TouchableOpacity
            onPress={() => {
              setShowOptionsMenu(!showOptionsMenu);
            }}>
            <Vectors.ThreeDots />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{display: !showOptionsMenu ? 'none' : 'flex'}}>
        <OptionsMenu isActivity={false} />
      </View>
    </View>
  );
};

export default ChatNavigationHeader;
