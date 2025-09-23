// FR une barre de navigation pour différentes sections dans une application(FrameFigma022A)
// EN  navigation bar for different sections within an application (FrameFigma022A)

import React, { useState, useEffect,useRef } from 'react';
import { View, Pressable, Text, TextInput, Platform, NativeScrollEvent, Animated, Easing} from 'react-native';
import MembersScreen from '../../../pages/MembersSection/MembersScreen/Code';
import FriendListScreen from '../../../pages/MembersSection/FriendListScreen/Code';
import NetworkScreen from '../../../pages/MembersSection/NetworkScreen/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import { ProfileOwner } from '../../../types/Profile/PublicProfile/MyProfileType';
import {User} from '../../../redux/Features/Users/userTypes';

// import styles (Android & Ios)
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const MembersNavigator = (_props: {navigation: NavigationProp<ParamListBase>}) => {
  const {translations, language}=useSelector((state: RootState)=>state.language);
  const [activeButton, setActiveButton] = useState("Members");
  const [subFilter, setSubFilter] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [isScrolling , setIsScrolling] = useState(false);
  const { user, users } = useSelector((state: RootState) => state.user);
  const { activities } = useSelector((state: RootState) => state.activity);
  const [userActivities, setUserActivities] = useState<Activity[]>([]);
  const userID = user._id;
  const profileOwner: ProfileOwner | User = userID === user?._id ? user : users.find((u: { _id: string }) => u._id === userID) || user;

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
  
  const handleScrolling = ({ nativeEvent }: { nativeEvent: NativeScrollEvent }) => {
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


  useEffect(() => {
      // User is organising
      const userOrganisedActivities = activities.filter((activity: Activity) => activity.basicInfo.author === user._id);
      // User is Attending
      const userAttendedActivities = activities.filter((activity: Activity) => activity.social.attendees?.includes(user._id));
      setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
      console.log(userActivities)
  
    }, [user._id, activities]);

  return (
  <>
    <View key={language} style={styles.menuContainer}>
      <Pressable
        style={[
          styles.button,
          activeButton === "Members" && { backgroundColor: "#59c09b" },
        ]}
        onPress={() => setActiveButton("Members")}
      >
        <Text style={styles.text}>
          {translations.JsonTopNav.JsonMembersFirstLine}
        </Text>
      </Pressable>

      <View style={styles.separator} />

      <Pressable
        style={[
          styles.button,
          activeButton === "Network" && { backgroundColor: "#59c09b" },
        ]}
        onPress={() => setActiveButton("Network")}
      >
        <Text style={styles.text}>
          {translations.JsonTopNav.JsonMembersSecondLineNetwork}
        </Text>
      </Pressable>

      <View style={styles.separator} />

      <Pressable
        style={[
          styles.button,
          activeButton === "FriendList" && { backgroundColor: "#59c09b" },
        ]}
        onPress={() => setActiveButton("FriendList")}
      >
        <Text style={styles.text}>
          {translations.JsonTopNav.JsonMembersSecondLineFriends}
        </Text>
      </Pressable>
    </View>

    {/* FR Bloc animé (filtre + recherche) */}
    {/* EN Animated block (filter + search) */}
    {(activeButton === "Members" || activeButton === "Network") && !isScrolling && (
      <Animated.View style={[{ opacity, transform: [{ translateY }] }]}>
        {activeButton === "Members" && (
          <>
            <View style={styles.secondaryMenuContainer}>
              <Pressable
                style={[
                  styles.smallButton,
                  subFilter === "Male" && { backgroundColor: "#59c09b" },
                ]}
                onPress={() => setSubFilter("Male")}
              >
                <Text style={styles.smallText}>
                  {translations.JsonMembersScreen.JsonMemberMale}
                </Text>
              </Pressable>

              <View style={styles.smallSeparator} />

              <Pressable
                style={[
                  styles.smallButton,
                  subFilter === "Professional" && { backgroundColor: "#59c09b" },
                ]}
                onPress={() => setSubFilter("Professional")}
              >
                <Text style={styles.smallText}>
                  {translations.JsonMembersScreen.JsonMemberPro}
                </Text>
              </Pressable>

              <View style={styles.smallSeparator} />

              <Pressable
                style={[
                  styles.smallButton,
                  subFilter === "Female" && { backgroundColor: "#59c09b" },
                ]}
                onPress={() => setSubFilter("Female")}
              >
                <Text style={styles.smallText}>
                  {translations.JsonMembersScreen.JsonMemberFemale}
                </Text>
              </Pressable>
            </View>

            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput && styles.noOutline}
                placeholder={
                  translations.JsonMembersScreen.JsonSearchMemberPlaceHolder
                }
                placeholderTextColor="#CCCCCC"
                onChangeText={(text) => setSearchValue(text)}
              />
            </View>
          </>
        )}
          </Animated.View>
    )}


        {activeButton === "Network" && !isScrolling && (
          <>
            <View style={styles.legendItems}>
              <View style={styles.legendItem}>
                <View style={styles.legendCircleGray}></View>
                <Text style={styles.legendText}>
                  {
                    translations.JsonProfilePages.JsonMyProfileScreen
                      .JsonPeopleMet
                  }
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={styles.legendCircleBlue}></View>
                <Text style={styles.legendText}>
                  {
                    translations.JsonProfilePages.JsonMyProfileScreen
                      .JsonPeopleFriend
                  }
                </Text>
              </View>
            </View>
          </>
        )}
    
    {activeButton === "Members" && (
      <MembersScreen
        searchValue={searchValue}
        subFilter={subFilter}
        handleScrolling={handleScrolling}
      />
    )}

    {activeButton === "Network" && (
      <NetworkScreen
        users={users}
        profileOwner={profileOwner}
        userActivities={userActivities}
        handleScrolling={handleScrolling}
      />
    )}

    {activeButton === "FriendList" && (
      <FriendListScreen users={users} />
    )}
  </>
);
}


export default MembersNavigator;