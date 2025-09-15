import {RouteProp} from "@react-navigation/native";
import {StackNavigationProp} from "@react-navigation/stack";
import React from "react";

export type RootStackComponent<RouteName extends keyof RootStackParamList> = React.FC<{
    navigation: StackNavigationProp<RootStackParamList, RouteName>,
    route: RouteProp<RootStackParamList, RouteName>
}>

export type RootStackParamList = {
    VipBadges: undefined;
};


export type MainRootStackParamsList = {
    Home: undefined; // Aucun paramètre pour l'écran Home
    Start: undefined;
    Languages: undefined;
    Email: undefined;
    Password: undefined;
    NewUserPassword: undefined;
    ResetPassword: undefined;
    VerifyEmail: undefined;
    CreateProfile: undefined;
    LoggedIn: undefined;
    Activities: undefined;
    MembersNavigator: undefined;
    ConceptSlides: undefined;
    News: undefined;
    ContactUs: undefined;
    Activity: { activityId: string }; // L'écran Activity prend un paramètre "activityId"
    MyProfileScreen: { userId: string }; // L'écran MyProfileScreen prend un paramètre "userId"
    ProfileScreen: { userId: string };
    EditProfile: undefined;
    CopyActivity: { activityId: string };
  };
  