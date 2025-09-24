//   🇫🇷 Cette page gère les actions de participation à une activité : Joindre une activité - Quitter une activité (FrameFigma041)
//   🇬🇧 This page handles user participation actions for an activity: Join an activity - Leave an activity (FrameFigma041)

import React from 'react';
import {View, Platform} from 'react-native';

// 🇫🇷 Importation des services
// 🇬🇧 Import of services
import {authorServices} from '../../../services/activities/auhorServices';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import ParticipateUnsubscribeInviteButton from '../ActivityParticipateButton/Code';

// 🇫🇷 Importation des styles
// 🇬🇧 Import of styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

interface Props {
  cbParticipate: () => void;
  cbLeave: () => void;
  cbInvite: () => void;
  id: string;
  act: Activity;
  disabled?: boolean;
  cbDeleteParticipate?: () => void;
}

const ActivityDetailsButtonTopComponent: React.FC<Props> = ({
  cbParticipate,
  cbLeave,
  cbInvite,
  id,
  act: _act,
  disabled = false,
  cbDeleteParticipate,
}) => {
  const {activityView} = useSelector((state: RootState) => state.activity);
  const {user} = useSelector((state: RootState) => state.user);

  return (
    <View style={styles.ButtonsContainer}>
      {/* 🇫🇷 Bouton pour inviter un ami à une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
             🇬🇧 Button to invite a friend to an activity. It uses the MyButtonPress component and passes the relevant props to it. */}
      <ParticipateUnsubscribeInviteButton
        disabled={disabled}
        activity={activityView}
        user={user}
        type={'invite'}
        handleClick={cbInvite}
      />
      {!activityView.attendees?.includes(user._id) ? (
        activityView.waitingList?.includes(user._id) ? (
          // 🇫🇷 Bouton pour quitter la liste d'attente d'une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
          // 🇬🇧 Button to leave the waiting list for an activity. It uses the MyButtonPress component and passes the relevant props to it.
          <ParticipateUnsubscribeInviteButton
            disabled={disabled}
            activity={activityView}
            user={user}
            type={'leave'}
            handleClick={cbLeave}
          />
        ) : (
          // 🇫🇷 Bouton pour participer à une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
          // 🇬🇧 Button to join an activity. It uses the MyButtonPress component and passes the relevant props to it.
          <ParticipateUnsubscribeInviteButton
            disabled={disabled}
            activity={activityView}
            user={user}
            type={'participate'}
            handleClick={cbParticipate}
          />
        )
      ) : (
        !authorServices.isAuthor(activityView.author, id) && (
          // 🇫🇷 Bouton pour quitter une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
          // 🇬🇧 Button to leave an activity. It uses the MyButtonPress component and passes the relevant props to it.
          <ParticipateUnsubscribeInviteButton
            disabled={disabled}
            activity={activityView}
            user={user}
            type={'delete'}
            handleClick={cbDeleteParticipate}
          />
        )
      )}
    </View>
  );
};

export default ActivityDetailsButtonTopComponent;
