//   🇫🇷 Cette page gère les actions de participation à une activité : Joindre une activité - Quitter une activité (FrameFigma041)
//   🇬🇧 This page handles user participation actions for an activity: Join an activity - Leave an activity (FrameFigma041)

import React from 'react';
import {View} from 'react-native';

// 🇫🇷 Importation des services
// 🇬🇧 Import of services
import {authorServices} from '../../../services/activities/auhorServices';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {Activity} from '../../../redux/Features/Activity/activityTypes';

// 🇫🇷 Importation des styles
// 🇬🇧 Import of styles
import styles from './Styles/Web';
import ParticipateUnsubscribeInviteButton from '../ActivityParticipateButton/Code';

interface Props {
  cbParticipate: () => void;
  cbLeave: () => void;
  cbInvite: () => void;
  id: string;
  act: Activity;
  disabled?: boolean;
  cbDeleteParticipate?: () => void;
  style?: object;
  scale?: number;
}

const ActivityDetailsButtonTopComponent: React.FC<Props> = ({
  cbParticipate,
  cbLeave,
  cbInvite,
  id,
  act: _act,
  disabled = false,
  cbDeleteParticipate,
  style,
  scale
}) => {
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);

  return (
    <View style={ !style ? styles.ButtonsContainer : style}>
      {/* 🇫🇷 Bouton pour inviter un ami à une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
             🇬🇧 Button to invite a friend to an activity. It uses the MyButtonPress component and passes the relevant props to it. */}
      <ParticipateUnsubscribeInviteButton disabled={disabled} type="invite" activity={activityView} user={user} handleClick={cbInvite} scale={scale !== undefined ? scale : 1} />
      {!activityView.attendees?.includes(user._id) ? (
        activityView.waitingList?.includes(user._id) ? (
          // 🇫🇷 Bouton pour quitter la liste d'attente d'une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
          // 🇬🇧 Button to leave the waiting list for an activity. It uses the MyButtonPress component and passes the relevant props to it.
          <ParticipateUnsubscribeInviteButton disabled={disabled} type="leave" activity={activityView} user={user} handleClick={cbLeave} scale={scale !== undefined ? scale : 1} />
        ) : (
          // 🇫🇷 Bouton pour participer à une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
          // 🇬🇧 Button to join an activity. It uses the MyButtonPress component and passes the relevant props to it.
          <ParticipateUnsubscribeInviteButton disabled={disabled} type="participate" activity={activityView} user={user} handleClick={cbParticipate} scale={scale !== undefined ? scale : 1} />
        )
      ) : (
        !authorServices.isAuthor(activityView.author, id) && (
          // 🇫🇷 Bouton pour quitter une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
          // 🇬🇧 Button to leave an activity. It uses the MyButtonPress component and passes the relevant props to it.
          <ParticipateUnsubscribeInviteButton disabled={disabled} type="delete" activity={activityView} user={user} handleClick={cbDeleteParticipate} scale={scale !== undefined ? scale : 1} />
        )
      )}
    </View>
  );
};

export default ActivityDetailsButtonTopComponent;
