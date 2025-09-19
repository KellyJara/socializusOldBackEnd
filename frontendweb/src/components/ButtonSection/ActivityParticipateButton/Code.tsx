// FR Gère le processus d'inscription et de désinscription à une activité
// EN Manages the process of registering and unregistering for an activity

import React from 'react';
import MyButtonPress from '../../ButtonSection/PressButton/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import {User} from '../../../redux/Features/Users/userTypes';
import Vectors from '../../../constants/Vectors';

interface ParticipateUnsubscribeProps {
  disabled: boolean;
  activity: Activity;
  user: User;
  type: string;
  handleClick?: () => void;
  scale?: number;
}

const ParticipateUnsubscribeInviteButton: React.FC<ParticipateUnsubscribeProps> = ({disabled, type = 'participate', activity, user, handleClick, scale}) => {
  const {translations} = useSelector((state: RootState) => state.language);

  switch (type) {
    case 'leave':
      return (
        <MyButtonPress
          disabled={disabled}
          text={
            translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal
              .JsonIsWaitingListModalTextB
          }
          txtCol="white"
          txtS={18 * (scale ? scale : 1)}
          txtFW="bold"
          w={160 * (scale ? scale : 1)}
          h={50 * (scale ? scale : 1)}
          bgC={disabled ? 'grey' : 'orange'}
          br={10}
          cb={handleClick}
          textAlign="center"
        />
      );

    case 'delete':
      return (
        <MyButtonPress
          disabled={disabled}
          text={translations.JsonActivityPages.JsonActivityScreen.JsonUnsubscribe}
          txtCol="white"
          txtS={18 * (scale ? scale : 1)}
          txtFW="bold"
          w={170 * (scale ? scale : 1)}
          h={50 * (scale ? scale : 1)}
          bgC={disabled ? 'grey' : 'red'}
          br={10}
          cb={handleClick}
        />
      );

    case 'participate':
      return (
        <MyButtonPress
          disabled={disabled || activity.social.coOrganizers?.includes(user._id)}
          text={translations.JsonActivityPages.JsonActivityScreen.JsonParticipate}
          txtCol="white"
          txtS={18 * (scale ? scale : 1)}
          txtFW="bold"
          w={170 * (scale ? scale : 1)}
          h={50 * (scale ? scale : 1)}
          bgC={disabled || activity.social.coOrganizers?.includes(user._id) ? 'grey' : '#59c09b'}
          br={10}
          cb={handleClick}
        />
      );

    case 'invite':
      return (
        <MyButtonPress
          disabled={disabled}
          text={translations.JsonActivityPages.JsonActivityScreen.JsonInvite}
          txtCol="white"
          txtS={18 * (scale ? scale : 1)}
          txtFW="bold"
          w={170 * (scale ? scale : 1)}
          h={50 * (scale ? scale : 1)}
          bgC={disabled ? 'grey' : '#1976D2'}
          br={10}
          cb={handleClick}
          Icon={Vectors.GeneralBlackAndWhiteShareWhite}
          wIcon={15}
          hIcon={15}
        />
      );

    default:
      return null;
  }
};

export default ParticipateUnsubscribeInviteButton;
