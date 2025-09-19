//GB, The following compoenent own the responsability to build up the naviagtion header of the current message screen
//FR,  Le composant suivant est chargé de construire l'en-tête de navigation de l'écran du message en cours

import React, {useState} from 'react';
import {View, Image, Text, TouchableOpacity, useWindowDimensions} from 'react-native';

import stylesDesktop from './styles/StyleDesktop';
import stylesTablet from './styles/StyleTablet';
import stylesMobile from './styles/StyleMobile';

import {ObjectIdString} from '../../../types/User/IUser';
import IUserBasics from '../../../types/User/IUserBasics';
import Vectors from '../../../constants/Vectors';
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import {Activity} from '../../../redux/Features/Activity/activityTypes';

const OptionsMenu = ({isActivity}: {isActivity: boolean}) => {
  const {translations} = useSelector((state: RootState) => state.language)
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
      <TouchableOpacity style={{padding: 10}} onPress={() => alert('Afficher le profil')}>
        {isActivity ? (
          <Text style={{color: 'white', fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>{translations.JsonPrivateChatScreen.JsonPopupDisplayActivity}</Text>
        ) : (
          <Text style={{color: 'white', fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>{translations.JsonPrivateChatScreen.JsonPopupDisplayProfile}</Text>
        )}
      </TouchableOpacity>
      <TouchableOpacity style={{padding: 10}} onPress={() => alert('Notifications en silencieux')}>
        <Text style={{color: 'white', fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>{translations.JsonPrivateChatScreen.JsonPopupSilentNotifications}</Text>
      </TouchableOpacity>
      {isActivity ? null : (
        <>
          <TouchableOpacity style={{padding: 10}} onPress={() => alert('Signaler')}>
            <Text style={{color: 'white', fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>{translations.JsonPrivateChatScreen.JsonPopupReport}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{padding: 10}} onPress={() => alert('Bloquer')}>
            <Text style={{color: 'white', fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>{translations.JsonPrivateChatScreen.JsonPopupBlock}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{padding: 10}} onPress={() => alert('Effacer le contenu')}>
            <Text style={{color: 'white', fontFamily: 'Poppins, sans-serif', fontWeight: 600}}>{translations.JsonPrivateChatScreen.JsonPopupClearContent}</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const ChatNavigationHeader = ({activity}: {activity: Activity; receiver: {_id: ObjectIdString} & IUserBasics}) => {
  const {width} = useWindowDimensions();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const styles = width <= 425 ? stylesMobile : width > 425 && width <= 768 ? stylesTablet : stylesDesktop;
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);

  return (
    <View>
      <View style={styles.customizedHeader}>
        {width <= 425 ? (
          <View style={styles.previousButton}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Vectors.GeneralBlackAndWhitePreviousWhite />
            </TouchableOpacity>
          </View>
        ) : null}
        <View style={styles.receiverContainer}>
          <Image source={{uri: ''}} style={styles.image} />
          <Text style={styles.receiverName}>Placeholder</Text>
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
        <OptionsMenu isActivity={activity !== null} />
      </View>
    </View>
  );
};

export default ChatNavigationHeader;
