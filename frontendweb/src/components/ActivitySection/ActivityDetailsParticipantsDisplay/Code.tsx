// 🇫🇷 Ce composant affiche les participants à une activité et permet de les afficher/masquer avec une flèche déroulante. (FrameFigma041)
// 🇬🇧 This component displays activity participants and allows toggling visibility with a dropdown arrow. (FrameFigma041)

import React from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';

import ParticipantCard from '../../CardSection/ParticpantsCard/Code';

import {authorServices} from '../../../services/activities/auhorServices';

import Vectors from '../../../constants/Vectors';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import {User} from '../../../redux/Features/Users/userTypes';

import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

// 🇫🇷 Importation des styles
// 🇬🇧 Import of styles
import styles from './Styles/Web';

interface ActivityDetailsParticipantsDisplayProps {
  title: string;
  activity: Activity;
  data: Array<User>;
  groupeData: Array<User>;
  setter: (_value: boolean) => void;
  getter: () => boolean;
  isUserAuthor: boolean;
  type: string | null;
  friendsNumber?: string | number;
  minAge?: null | number;
  maxAge?: null | number;
  hideTitle?: boolean;
  style?: object;
}

const ActivityDetailsParticipantsDisplay = ({
  title,
  activity,
  data,
  groupeData,
  setter,
  getter,
  isUserAuthor,
  type,
  friendsNumber,
  minAge,
  maxAge,
  hideTitle,
  style,
}: ActivityDetailsParticipantsDisplayProps) => {
  const {translations} = useSelector((state: RootState) => state.language);

  return (
    <View>
      {!hideTitle && (
        <View style={styles.titleAttendees}>
          <Text>
            {title} - ({data && data.length > 0 ? (data[0].profile.firstName ? data.length : 0) : 0})
          </Text>

          <View style={[styles.arrowDown, getter() === true && {transform: [{rotate: '90deg'}]}]}>
            <TouchableOpacity onPress={() => setter(!getter())}>
              <Vectors.RightArrow />
            </TouchableOpacity>
          </View>
        </View>
      )}
      {!hideTitle && (
        <View>
          {type === 'attendees' && minAge != 0 && maxAge != 0 && (
            <Text style={{textAlign: 'center'}}>
              {translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonGeneration} {minAge}-{maxAge}
            </Text>
          )}
        </View>
      )}

      {getter() && (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={groupeData}
          renderItem={({item: rowItems}) => (
            <View style={styles.row}>
              {Array.isArray(rowItems) ? (
                rowItems.map((item: User) =>
                  item?.profile.firstName ? (
                    <ParticipantCard
                      key={item._id}
                      participant={{
                        ...item,
                        profileImage: item.profile.profileImages || '',
                        appPoints: item.basicInfo.appPoints ?? 0,
                      }}
                      isAuthor={authorServices.isAuthor(activity.basicInfo.author, item._id)}
                      isUserAuthor={isUserAuthor}
                      type={type}
                      friendsNumber={friendsNumber}
                      minAge={minAge}
                      maxAge={maxAge}
                    />
                  ) : (
                    <Text key={item._id}>
                      {item.profile.firstName} {item.profile.lastName}
                    </Text>
                  ),
                )
              ) : (
                <Text>No participants</Text>
              )}
            </View>
          )}
          keyExtractor={(_, index) => index.toString()}
          style={{paddingHorizontal: 10, paddingVertical: 20, ...style}}
        />
      )}
    </View>
  );
};

export default ActivityDetailsParticipantsDisplay;
