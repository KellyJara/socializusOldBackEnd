import mongoose, { Schema, InferSchemaType, Document } from 'mongoose';

interface ITime {
  hour: number;
  minute: number;
}

/**
 * Schema for the time aspects of an activity.
 */
const timeSchema: Schema<ITime> = new Schema(
  {
    hour: { type: Number, min: 0, max: 23, required: true },
    minute: { type: Number, min: 0, max: 59, required: true },
  },
  { _id: false }
);

/**
 * Schema for activity.
 */
const ActivitySchema = new Schema(
  {
    title: String,
    description: String,
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    coOrganizers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    unApprovedUsers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    unApprovedCoOrganizers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    date: { type: Date, required: true },
    createActivityType: String,
    addressOnlyForAttendees: Boolean,
    inviteCommunity: Boolean,
    buyTicketsLink: String,
    friendsNumber: Number,
    notifyPreviousAttendees: Boolean,
    inviteMore: Boolean,
    requestCoOrga: Boolean,
    startTime: { type: timeSchema, required: true },
    endTime: timeSchema,
    googleUrl: String,
    myPosition: Boolean,
    location: {
      address: String,
      latitude: Number,
      longitude: Number,
      latitudeDelta: Number,
      longitudeDelta: Number,
      postalCode: String,
      locality: String,
    },
    metroStation: String,
    ages: { type: [String], default: [18, 99] },
    ageRestriction: Boolean,
    attendeesValidation: Boolean,
    attendeeLimit: Number,
    hasPrice: Boolean,
    price: Number,
    ticketLink: String,
    activityImage: String,
    infoLine: String,
    howToFind: String,
    topic: Number,
    activityTopicTitle: String,
    isOnline: Boolean,
    attendees: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    waitingList: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    allowGuests: Boolean,
    allowPhoneNumberDisplay: Boolean,
    friendsOnly: Boolean,
    selectPeople: Boolean,
    repeatEvent: Boolean,
    repeatGroupId: { type: Schema.Types.ObjectId },
    repeatEventFrequency: String,
    repeatEventDays: [String],
    repeatEventEndDate: { type: String, default: '' },
    repeatEventDate: { type: String, default: '' },
    requestCoOrganizers: Boolean,
    coOrganizerGifts: [String],
    coOrganizerConditions: [String],
    helpForOrganizers: Boolean,
    coOrganizerRequests: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    coOrganizerOffers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    whatsappLink: String,
    fbPageLink: String,
    fbGroupLink: String,
    meetupLink: String,
    telegramLink: String,
    otherLink: String,
    interested: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    communityOptionIsSelected: { type: Boolean, default: false },
    communityMeDistance: { type: Number, min: 2, max: 20 },
    communityMeetingPointDistance: { type: Number, min: 2, max: 20 },
    peopleMetNotif: { type: Boolean, default: false },
    peopleMetAsOrgaNotif: { type: Boolean, default: false },
    peopleWhoLoveMyTopicNotif: { type: Boolean, default: false },
    peopleLanguageIsSelected: { type: Boolean, default: false },
    peopleLanguageOptions: [String],
    optionalFeaturesIsSelected: { type: Boolean, default: false },
    optionalFeaturesOptions: [String],
    manageParityIsSelected: { type: Boolean, default: false },
    manageParityMalePercentage: { type: Number, min: 0, max: 100 },
    manageParityInfoLine: String,
    manageParityFriendsAllowed: { type: Number, min: 1, max: 5 },
    isShadowBanned: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

type ActivityModel = InferSchemaType<typeof ActivitySchema> & Document;

const Activity = mongoose.model<ActivityModel>('Activity', ActivitySchema);

export { Activity, ActivityModel, ITime };
