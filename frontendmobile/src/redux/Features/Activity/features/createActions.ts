import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import { ActivityState, CreateActivityPayload, CreateRecurrentActivitiesPayload, ApiResponse, Activity } from '../activityTypes';

export const createActivity = createAsyncThunk<
  ApiResponse<{ activity: Activity; recurrentActivities?: Activity[] }>,
  CreateActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/createActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('data', JSON.stringify({
        title: payload.title,
        description: payload.description,
        author: payload.author,
        date: payload.date,
        startTime: payload.startTime,
        endTime: payload.endTime,
        createActivityType: payload.createActivityType,
        addressOnlyForAttendees: payload.addressOnlyForAttendees,
        inviteCommunity: payload.inviteCommunity,
        buyTicketsLink: payload.buyTicketsLink,
        friendsNumber: payload.friendsNumber,
        requestCoOrga: payload.requestCoOrga,
        location: payload.location,
        ages: payload.ages,
        ageRestriction: payload.ageRestriction,
        attendeesValidation: payload.attendeesValidation,
        attendeeLimit: payload.attendeeLimit,
        hasPrice: payload.hasPrice,
        price: payload.price,
        ticketLink: payload.ticketLink,
        externalImageUrl: payload.externalImageUrl,
        infoLine: payload.infoLine,
        howToFind: payload.howToFind,
        topic: payload.topic,
        activityTopicTitle: payload.activityTopicTitle,
        isOnline: payload.isOnline,
        attendees: payload.attendees,
        waitingList: payload.waitingList,
        allowGuests: payload.allowGuests,
        allowPhoneNumberDisplay: payload.allowPhoneNumberDisplay,
        friendsOnly: payload.friendsOnly,
        selectPeople: payload.selectPeople,
        repeatEvent: payload.repeatEvent,
        repeatGroupId: payload.repeatGroupId,
        repeatEventFrequency: payload.repeatEventFrequency,
        repeatEventDays: payload.repeatEventDays,
        repeatEventEndDate: payload.repeatEventEndDate,
        repeatEventDate: payload.repeatEventDate,
        requestCoOrganizers: payload.requestCoOrganizers,
        coOrganizerGifts: payload.coOrganizerGifts,
        coOrganizerConditions: payload.coOrganizerConditions,
        helpForOrganizers: payload.helpForOrganizers,
        coOrganizerRequests: payload.coOrganizerRequests,
        coOrganizerOffers: payload.coOrganizerOffers,
        whatsappLink: payload.whatsappLink,
        fbPageLink: payload.fbPageLink,
        fbGroupLink: payload.fbGroupLink,
        meetupLink: payload.meetupLink,
        telegramLink: payload.telegramLink,
        otherLink: payload.otherLink,
        interested: payload.interested,
        communityOptionIsSelected: payload.communityOptionIsSelected,
        communityMeDistance: payload.communityMeDistance,
        communityMeetingPointDistance: payload.communityMeetingPointDistance,
        peopleLanguageIsSelected: payload.peopleLanguageIsSelected,
        peopleLanguageOptions: payload.peopleLanguageOptions,
        optionalFeaturesIsSelected: payload.optionalFeaturesIsSelected,
        optionalFeaturesOptions: payload.optionalFeaturesOptions,
        manageParityIsSelected: payload.manageParityIsSelected,
        manageParityMalePercentage: payload.manageParityMalePercentage,
        manageParityInfoLine: payload.manageParityInfoLine,
        manageParityFriendsAllowed: payload.manageParityFriendsAllowed,
      }));
      if (payload.images) {
        payload.images.forEach((image, index) => formData.append(`images[${index}]`, image));
      }
      const response = await apiClient.post<
        ApiResponse<{ activity: Activity; recurrentActivities?: Activity[] }>,
        FormData
      >('/activities', formData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la création de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const createRecurrentActivities = createAsyncThunk<
  ApiResponse<{ recurrentActivities: Activity[] }>,
  CreateRecurrentActivitiesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/createRecurrentActivities',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ recurrentActivities: Activity[] }>,
        Record<string, never>
      >(`/activities/${payload.id}/recurrent/${payload.repeatGroupId}`, {});
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la création des activités récurrentes',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addCreateExtraReducers = (builder: ActionReducerMapBuilder<ActivityState>) => {
  builder
    .addCase(createActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(createActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activity) {
        state.activities = [
          ...state.activities.filter((act) => act._id !== action.payload.data!.activity._id),
          action.payload.data.activity,
        ];
        state.currentActivity = action.payload.data.activity;
        if (action.payload.data.recurrentActivities) {
          state.activities = [
            ...state.activities.filter((act) => !action.payload.data!.recurrentActivities!.some((rec) => rec._id === act._id)),
            ...action.payload.data.recurrentActivities,
          ];
        }
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(createActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'create_activity_failed';
    })
    .addCase(createRecurrentActivities.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(createRecurrentActivities.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.recurrentActivities) {
        state.activities = [
          ...state.activities.filter((act) => !action.payload.data!.recurrentActivities.some((rec) => rec._id === act._id)),
          ...action.payload.data.recurrentActivities,
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(createRecurrentActivities.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'create_recurrent_activities_failed';
    });
};