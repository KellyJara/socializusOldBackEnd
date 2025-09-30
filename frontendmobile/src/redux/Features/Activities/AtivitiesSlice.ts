import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import IActivity from '../../../types/Activity/IActivity';
import IUser from '../../../types/User/IUser';

// Définition des types pour les propriétés de l'état
interface NetworkUser {
  id: string;
  name: string;
}

export interface CurrentActivityDate {
    id : string;
    _id : string;
    selectedDate: string;
    date: string;
    switchBtn: boolean;
    endTime: string;
  }

  export interface CurrentActivitySwitch {
    id : string;
    _id : string;
    date: Date | undefined;
    switchBtn: boolean;
    endTime: string;
    butLoc : string,
    googleResponse :object | undefined;
    switchMetroBtn : boolean;
    conditionNeedLoc : boolean;
    switchBtn18: boolean;
    switchBtn17: boolean;
    switchBtn16: boolean;
    switchBtn15: boolean;
    switchBtn14: boolean;
    switchBtn13: boolean;
    switchBtn12: boolean;
    switchBtn11: boolean;
    switchBtn10: boolean;
    switchBtn9: boolean;
    switchBtn8: boolean;
    switchBtn7: boolean;
    switchBtn6: boolean;
    switchBtn5: boolean;
    switchBtn4: boolean;
    switchBtn3: boolean;
    switchBtn2: boolean;
    switchBtn1: boolean;
    switchBtnUnlimitted: boolean;
    price: boolean;
    repeatEvent: boolean;
    editAll?: boolean;
    ageRestriction: boolean;
    switchBtnOption: boolean;
    guestWithFriends: boolean;
    manageParityIsSelected: boolean;
  }

interface ActivityType {
  isUserIdAvailable: boolean;
  activitiesLoading: boolean;
  activities: IActivity[];
  activityView: IActivity; 
  author: IUser; 
  activityTopicTitle: string;
  participate: boolean;
  userOrganisedActivities: IActivity[];
  userCoOrganisedActivities: IActivity[];
  userAttendedActivities: IActivity[];
  networkUsers: NetworkUser[];
  currentActivityDate: CurrentActivityDate; 
  currentActivity: Partial<IActivity>;
  currentActivitySwitch: CurrentActivitySwitch; // <--- Il faudrait peut-être définir un type plus précis pour cette propriété
  editAll: boolean;
}

// Définition du type pour les actions
interface ActivitiesActionPayload {
  id: string;
  value: ActivityType;
  networkUsers: NetworkUser[];
}

const initialState: ActivityType = {
  isUserIdAvailable: false,
  activitiesLoading: false,
  activities: [],
  activityView: {} as IActivity,
  author: {} as IUser,
  activityTopicTitle: '',
  participate: false,
  userOrganisedActivities: [],
  userCoOrganisedActivities: [],
  userAttendedActivities: [],
  networkUsers: [],
  currentActivityDate: {} as CurrentActivityDate,
  currentActivity: {},
  currentActivitySwitch: {} as CurrentActivitySwitch,
  editAll: false
};

const ActivitiesSlice = createSlice({
  name: 'activities',
  initialState: initialState,
  reducers: {
    setStateValue: (state, action: PayloadAction<ActivitiesActionPayload>) => {
      state = { ...state, ...action.payload.value };
    },

    setActivities: (state, action: PayloadAction<IActivity[]>) => {
      state.activities = action.payload;
    },

    setUserOrganisedActivities: (state, action: PayloadAction<{ id: string, value: IActivity[] }>) => {
        state.userOrganisedActivities = action.payload.value;
    },  

    setUserCoOrganisedActivities: (state, action: PayloadAction<{ id: string, value: IActivity[] }>) => {
        state.userOrganisedActivities = action.payload.value;
    },  

    setNetworkUsers: (state, action: PayloadAction<NetworkUser[]>) => {
      state.networkUsers = action.payload;
    },

    setCurrentActivity: (state, action: PayloadAction<Partial<IActivity>>) => {
      state.currentActivity = action.payload;
    },

    setActivityView: (state, action: PayloadAction<IActivity>) => {
        state.activityView = action.payload;
        console.log("Action Payload",action.payload);
      },

    setParticipate: (state, action: PayloadAction<boolean>) => {
      state.participate = action.payload;
    },

    setActivityTopicTitle: (state, action: PayloadAction<string>) => {
        state.activityTopicTitle = action.payload;
      },

    setAuthor: (state, action: PayloadAction<IUser>) => {
      state.author = action.payload;
    },

    setCurrentActivityDate: (state, action: PayloadAction<CurrentActivityDate>) => {
      state.currentActivityDate = action.payload;
    },

    setCurrentActivitySwitch: (state, action: PayloadAction<CurrentActivitySwitch>) => {
      state.currentActivitySwitch = action.payload;
    },

    setEditAll: (state, action: PayloadAction<boolean>) => {
      state.editAll = action.payload;
    },
  }
});

export default ActivitiesSlice;