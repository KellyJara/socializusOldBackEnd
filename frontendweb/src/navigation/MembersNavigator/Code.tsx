import React, { useRef, useState } from 'react';
import {createMaterialTopTabNavigator, MaterialTopTabNavigationEventMap} from '@react-navigation/material-top-tabs';
import {NavigationHelpers, ParamListBase, Route, useIsFocused} from '@react-navigation/native';
import {View, TouchableOpacity, Text, Animated, Pressable, TextInput, Easing, NativeScrollEvent, useWindowDimensions} from 'react-native';
import stylesMobile from './Styles/Web';
import {MaterialTopTabDescriptorMap} from '@react-navigation/material-top-tabs/lib/typescript/src/types';
import Vectors from '../../constants/Vectors';
import FriendListScreen from '../../pages/MembersSection/FriendListScreen/Code';
import styles from '../../pages/MembersSection/MembersResponsive/StyleDesktop';
import MembersScreen from '../../pages/MembersSection/MembersScreen/Code';
import NetworkScreen from '../../pages/MembersSection/NetworkScreen/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import IActivity from '../../types/Activity/IActivity';
import { ProfileOwner } from '../../types/Profile/MyProfile/MyProfileType';
import IUser from '../../types/User/IUser';

const Tab = createMaterialTopTabNavigator();

type CustomTabBarProps = {
  state: {routes: Route<string>[]; index: number};
  descriptors: MaterialTopTabDescriptorMap;
  navigation: NavigationHelpers<ParamListBase, MaterialTopTabNavigationEventMap>;
};

const CustomTabBar: React.FC<CustomTabBarProps> = ({state, descriptors, navigation}) => {
  return (
    <View style={{flexDirection: 'row'}}>
      {state.routes.map((route: Route<string>, index: number) => {
        const {options} = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? '#59C09B' : 'gray',
              borderRightWidth: index <= 1 ? 2 : 0,
              ...stylesMobile.buttonNav,
            }}>
            <Text
              style={{
                color: isFocused ? 'gray' : 'white',
                ...stylesMobile.titleText,
              }}>
              {typeof label === 'string' ? label : label({focused: isFocused, color: isFocused ? 'gray' : 'white', children: label.toString()})}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const MembersNavigator = () => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const [subFilter, setSubFilter] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [isScrolling, setIsScrolling] = useState(false);
  const {user, allUsers} = useSelector((state: RootState) => state.user);
  const [userActivities, _setUserActivities] = useState<IActivity[]>([]);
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
            <View style={isMobile ? stylesMobile.secondaryMenuContainer : styles.secondaryMenuContainer}>
              {/* Male */}
              <Pressable style={[styles.iconCircle, subFilter === 'Male' && styles.activeIconCircle]} onPress={() => setSubFilter('Male')}>
                <Vectors.ProfilesMaleSign width={20} height={20} />
              </Pressable>

              {/* Female */}
              <Pressable style={[styles.iconCircle, subFilter === 'Female' && styles.activeIconCircle]} onPress={() => setSubFilter('Female')}>
                <Vectors.ProfilesFemaleSign width={20} height={20} />
              </Pressable>

              {/* Pro */}
              <Pressable
                style={[styles.iconCircle, subFilter === 'Professional' && styles.activeIconCircle]}
                onPress={() => setSubFilter('Professional')}>
                <Text style={styles.proText}>{translations.JsonMembersScreen.JsonMemberPro}</Text>
              </Pressable>

              {/* Search */}
              <View style={styles.searchContainer}>
                <TextInput
                  style={[styles.searchInput, styles.noOutline]}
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

  const MembersScreenWrapper = () => {
    const isFocused = useIsFocused();
    if (isFocused)
      return (
        <>
          <SearchInputWrapper />
          <MembersScreen searchValue={searchValue} subFilter={subFilter} handleScrolling={handleScrolling} />
        </>
      );
  };

  const FriendsListScreenWrapper = () => {
    const isFocused = useIsFocused();
    if (isFocused) return <FriendListScreen allUsers={allUsers} />;
  };

  const NetworkHelper = () => {
    return (
      <View>
        <View style={{flex: 1, flexDirection: 'column', paddingTop: '5%'}}>
          <Text style={{textAlign: 'center'}}>{translations.JsonNetworkScreen.JsonNetworkHelperFirstLine}</Text>
          <View style={styles.legendItems}>
            <View style={styles.legendItem}>
              <View style={styles.legendCircleGray} />
              <Text style={{textAlign: 'center'}}>{' ' + translations.JsonNetworkScreen.JsonNetworkHelperPeopleMet}</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={styles.legendCircleBlue} />
              <Text style={{textAlign: 'center'}}>{' ' + translations.JsonNetworkScreen.JsonNetworkHelperFriends}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const NetworkScreenWrapper = () => {
    const isFocused = useIsFocused();
    if (isFocused)
      return (
        <View>
          <NetworkHelper />
          <NetworkScreen profileOwner={profileOwner} allUsers={allUsers} userActivities={userActivities} handleScrolling={handleScrolling} />;
        </View>
      );
  };

  return <Tab.Navigator
    screenOptions={{
      tabBarScrollEnabled: false,
    }}
    tabBar={props => <CustomTabBar {...props} />}>
    <Tab.Screen name={translations.JsonTopNav.JsonMembersFirstLine} component={MembersScreenWrapper} />
    <Tab.Screen name={translations.JsonTopNav.JsonMembersSecondLineNetwork} component={NetworkScreenWrapper} />
    <Tab.Screen name={translations.JsonTopNav.JsonMembersSecondLineFriends} component={FriendsListScreenWrapper} />
  </Tab.Navigator>;
};

export default MembersNavigator;