//FR gère le processus de demande pour devenir co-organisateur d'une activité (FrameFigma041),(FrameFigma044)
//EN Manage the request process to become a co-organizer of an activity (FrameFigma041),(FrameFigma044)
import React from 'react';
import { View, Text } from 'react-native';
import MyButtonPress from '../PressButton/Code';
import IActivity from '../../../types/Activity/IActivity';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

interface CoOrganizeButtonProps {
  requestCoOrga: boolean;
  userId: string;
  activityAuthorId: string;
  activityView: IActivity;
  openCoOrganizersPopup: () => void;
  leaveCoOrganisateur: () => void;
  containerStyle?: object;
  fromParticipantView?: boolean;
  scale?: number;
}

const CoOrganizeButton: React.FC<CoOrganizeButtonProps> = ({
  requestCoOrga,
  userId,
  activityAuthorId,
  activityView,
  openCoOrganizersPopup,
  leaveCoOrganisateur,
  containerStyle = {},
  fromParticipantView = false,
  scale
}) => {
  const hasRequested = activityView?.coOrganizerRequests?.includes(userId);
  const { translations } = useSelector((state: RootState) => state.language);

  if (!requestCoOrga || userId === activityAuthorId) return null;

  return (
    <View
      style={
        fromParticipantView
          ? {
              flexDirection: 'column',
              alignItems: 'center',
              paddingHorizontal: 20,
              paddingTop: 20,
              ...containerStyle,
            }
          : { ...containerStyle }
      }
    >
      {fromParticipantView && (
        <Text
          style={{
            flexWrap: 'wrap',
            paddingHorizontal: 20,
            marginBottom: 20,
          }}
        >
          {translations.ParticipantsUser.JsonHelpOrganiser}
        </Text>
      )}

      <MyButtonPress
        text={
          hasRequested
            ? translations.ParticipantsUser.JsonLeaveCoHost
            : fromParticipantView
            ? translations.ParticipantsUser.JsonCoOrganiser
            : translations.JsonActivityPages.JsonActivityScreen.JsonHelpAndOrganisation
        }
        txtCol="white"
        txtS={18 * (scale ? scale : 1)}
        txtFW="bold"
        w={190 * (scale ? scale : 1)}
        h={47 * (scale ? scale : 1)}
        bgC="#FFA113"
        br={10}
        disabled={!requestCoOrga}
        cb={hasRequested ? leaveCoOrganisateur : openCoOrganizersPopup}
        textAlign ='center'
      />
    </View>
  );
};

export default CoOrganizeButton;
