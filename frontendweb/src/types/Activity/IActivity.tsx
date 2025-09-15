import { ImageUrlProps } from "../Others/FilesTypes";

export interface ITime {
    hour: number;
    minute: number;
}

export interface ILocation {
    address: string;
    latitude: number;
    longitude: number;
    latitudeDelta?: number;
    longitudeDelta?: number;
    postalCode?: string;
    locality?: string;
}

export default interface IActivity {
    isShadowBanned: boolean;
    disabledLike: boolean;
    isPassed: boolean;
    id : string;
    _id: string;
    title: string;
    description?: string;
    author: string;
    coOrganizers?: string[];
    unApprovedUsers?: string[];
    unApprovedCoOrganizers?: string[];
    date: string;
    endDate?: string;
    createActivityType?: string;
    addressOnlyForAttendees?: boolean;
    inviteCommunity?: boolean;
    buyTicketsLink?: string;
    friendsNumber?: number;
    notifyPreviousAttendees?: boolean;
    inviteMore?: boolean;
    requestCoOrga?: boolean;
    startTime: ITime;
    endTime?: ITime;
    googleUrl?: string;
    myPosition?: boolean;
    location: ILocation;
    metroStation?: string;
    ages?: string[];
    ageRestriction?: boolean;
    attendeesValidation?: boolean;
    attendeeLimit?: number;
    hasPrice?: boolean;
    price?: number;
    ticketLink?: string;
    activityImage: string | ImageUrlProps;
    infoLine?: string;
    howToFind?: string;
    topic: number;
    activityTopicTitle?: string;
    isOnline?: boolean;
    attendees?: string[];
    attendeesPresent?: string[];
    waitingList?: string[];
    allowGuests?: boolean;
    allowPhoneNumberDisplay?: boolean;
    friendsOnly?: boolean;
    selectPeople?: boolean;
    repeatEvent?: boolean;
    repeatGroupId?: string;
    repeatEventFrequency?: string;
    eventDay?: number;
    repeatEventDays?: number[];
    repeatEventEndDate?: string;
    repeatDays?: number[];
    repeatEventDate?: string;
    requestCoOrganizers?: boolean;
    coOrganizerGifts?: string[];
    coOrganizerConditions?: string[];
    helpForOrganizers?: boolean;
    coOrganizerRequests?: string[];
    coOrganizerOffers?: string[];
    whatsappLink?: string;
    fbPageLink?: string;
    fbGroupLink?: string;
    meetupLink?: string;
    telegramLink?: string;
    otherLink?: string;
    interested?: string[];
    createdAt?: Date;
    updatedAt?: Date;
    communityOptionIsSelected?: boolean;
    communityMeDistance?: number;
    communityMeetingPointDistance?: number;
    peopleMetNotif?: boolean;
    peopleMetAsOrgaNotif?: boolean;
    peopleWhoLoveMyTopicNotif?: boolean;
    peopleLanguageIsSelected?: boolean;
    peopleLanguageOptions?: string[];
    optionalFeaturesIsSelected?: boolean;
    optionalFeaturesOptions?: string[];
    manageParityIsSelected?: boolean;
    manageParityMalePercentage?: number;
    manageParityInfoLine?: string;
    manageParityFriendsAllowed?: number;
}

