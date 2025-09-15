// FR une barre de navigation pour différentes sections dans une application(FrameFigma022A)
// EN  navigation bar for different sections within an application (FrameFigma022A)

import React, {useState, useEffect, useRef} from 'react';
import {View, Pressable, Text, TextInput, NativeScrollEvent, Animated, Easing, useWindowDimensions, ScrollView} from 'react-native';

import MembersScreen from '../MembersScreen/Code';
import FriendListScreen from '../FriendListScreen/Code';
import NetworkScreen from '../NetworkScreen/Code';
import TopListsContainer from '../TopLists/TopListsContainer';

import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
import IActivity from '../../../types/Activity/IActivity';
import {ProfileOwner} from '../../../types/Profile/MyProfile/MyProfileType';
import IUser from '../../../types/User/IUser';

import {Vectors} from '../../../constants/Vectors';

// import styles Web
import stylesDesktop from './StyleDesktop';
import stylesMobile from './StyleMobile';
import MembersNavigator from '../../../navigation/MembersNavigator/Code';

const MembersResponsive = (_props: {navigation: NavigationProp<ParamListBase>}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const [subFilter, setSubFilter] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [isScrolling, setIsScrolling] = useState(false);
  const {user, allUsers} = useSelector((state: RootState) => state.user);
  const {activities} = useSelector((state: RootState) => state.activities);
  const [userActivities, setUserActivities] = useState<IActivity[]>([]);
  const userID = user._id;
  const profileOwner: ProfileOwner | IUser = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID) || user;

  const headerAnim = useRef(new Animated.Value(0)).current;
  const scrollOffset = useRef(0);

  const translateY = headerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -100],
    extrapolate: 'clamp',
  });

  const opacity = headerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const handleScrolling = ({nativeEvent}: {nativeEvent: NativeScrollEvent}) => {
    const currentOffset = nativeEvent.contentOffset.y;
    scrollOffset.current = currentOffset;

    const shouldShow = currentOffset <= 0; // tout en haut
    const shouldHide = currentOffset > 10;

    setIsScrolling(!shouldShow); // true si on n’est pas tout en haut

    Animated.timing(headerAnim, {
      toValue: shouldHide ? 1 : 0,
      duration: 350,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const SearchInputWrapper = () => {
    return (
      <>
        {!isScrolling && (
          <Animated.View style={[{opacity, transform: [{translateY}]}]}>
            <View style={isMobile ? stylesMobile.secondaryMenuContainer : stylesDesktop.secondaryMenuContainer}>
              {/* Male */}
              <Pressable
                style={[stylesDesktop.iconCircle, subFilter === 'Male' && stylesDesktop.activeIconCircle]}
                onPress={() => setSubFilter('Male')}>
                <Vectors.ProfilesMaleSign width={20} height={20} />
              </Pressable>

              {/* Female */}
              <Pressable
                style={[stylesDesktop.iconCircle, subFilter === 'Female' && stylesDesktop.activeIconCircle]}
                onPress={() => setSubFilter('Female')}>
                <Vectors.ProfilesFemaleSign width={20} height={20} />
              </Pressable>

              {/* Pro */}
              <Pressable
                style={[stylesDesktop.iconCircle, subFilter === 'Professional' && stylesDesktop.activeIconCircle]}
                onPress={() => setSubFilter('Professional')}>
                <Text style={stylesDesktop.proText}>{translations.JsonMembersScreen.JsonMemberPro}</Text>
              </Pressable>

              {/* Search */}
              <View style={stylesDesktop.searchContainer}>
                <TextInput
                  style={[stylesDesktop.searchInput, stylesDesktop.noOutline]}
                  placeholder={translations.JsonMembersScreen.JsonSearchMemberPlaceHolder}
                  placeholderTextColor="#CCCCCC"
                  onChangeText={text => {
                    const cleaned = text.replace(/\s+/g, ' ').trimStart();
                    setSearchValue(cleaned);
                  }}
                  value={searchValue}
                />
              </View>
            </View>
          </Animated.View>
        )}
      </>
    );
  };

  useEffect(() => {
    const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
    const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
    setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    console.log(userActivities);
  }, [user._id, activities]);

  return (
    <>
      {!isMobile ? (
        <View style={stylesDesktop.mainContainer}>
          {/* LEFT COLUMN: MembersScreen */}
          <View style={stylesDesktop.leftColumn}>
            <View style={stylesDesktop.headerRow}>
              <Text style={stylesDesktop.headerTitleLeft}>{translations.JsonTopNav.JsonMembersFirstLine}</Text>
            </View>
            <SearchInputWrapper />
            {/* ✅ Nouvelle ligne avec MembersScreen + TopListsContainer */}
            <View style={stylesDesktop.membersWithTopListsRow}>
              <View style={stylesDesktop.membersGrid}>
                <MembersScreen searchValue={searchValue} subFilter={subFilter} handleScrolling={handleScrolling} />
              </View>

              <View style={stylesDesktop.topListsBox}>
                <TopListsContainer />
              </View>
            </View>
          </View>

          {/* RIGHT COLUMN: FriendList + Network */}
          <View style={stylesDesktop.rightColumn}>
            <View style={stylesDesktop.rightTop}>
              <View style={stylesDesktop.headerRow}>
                <View style={stylesDesktop.headerRight}>
                  <Text style={stylesDesktop.headerTitleSmall}>{translations.JsonTopNav.JsonMembersSecondLineFriends}</Text>
                </View>
              </View>
              <FriendListScreen allUsers={allUsers} />
            </View>
            <View style={stylesDesktop.rightBottom}>
              <View style={stylesDesktop.headerRow}>
                <View style={stylesDesktop.headerRight}>
                  <Text style={stylesDesktop.headerTitleSmall}>{translations.JsonTopNav.JsonMembersSecondLineNetwork}</Text>
                </View>
              </View>
              <NetworkScreen allUsers={allUsers} profileOwner={profileOwner} userActivities={userActivities} handleScrolling={handleScrolling} />
            </View>
          </View>
        </View>
      ) : (
        <ScrollView>
          <MembersNavigator />
        </ScrollView>
      )}
    </>
  );
};

export default MembersResponsive;
