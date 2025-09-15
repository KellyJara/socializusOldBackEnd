export interface Time {
  hour: number;
  minute: number;
}

export interface BasicInfo {
  title: string;
  description: string;
  author: string;
  isShadowBanned: boolean;
  isBanned: boolean;
}

export interface Schedule {
  date: string;
  startTime: Time;
  endTime?: Time;
  repeatEvent: boolean;
  repeatGroupId?: string;
  repeatEventFrequency?: string;
  repeatEventDays: string[];
  repeatEventEndDate?: string;
  repeatEventDate?: string;
}

export interface Location {
  address: string;
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
  postalCode: string;
  locality: string;
  metroStation: string;
  googleUrl: string;
  myPosition: boolean;
  communityMeDistance: number;
  communityMeetingPointDistance: number;
}

export interface Social {
  coOrganizers: string[];
  unApprovedCoOrganizers: string[];
  coOrganizerRequests: string[];
  coOrganizerOffers: string[];
  attendees: string[];
  waitingList: string[];
  unApprovedUsers: string[];
  interested: string[];
  communityOptionIsSelected: boolean;
}

export interface Restrictions {
  ages: string[];
  ageRestriction: boolean;
  attendeeLimit?: number;
  hasPrice: boolean;
  price?: number;
  ticketLink?: string;
  friendsOnly: boolean;
  selectPeople: boolean;
  allowGuests: boolean;
  allowPhoneNumberDisplay: boolean;
  manageParityIsSelected: boolean;
  manageParityMalePercentage?: number;
  manageParityInfoLine?: string;
  manageParityFriendsAllowed?: number;
}

export interface Links {
  buyTicketsLink?: string;
  whatsappLink?: string;
  fbPageLink?: string;
  fbGroupLink?: string;
  meetupLink?: string;
  telegramLink?: string;
  otherLink?: string;
}

export interface Features {
  createActivityType?: string;
  activityImages: string[];
  infoLine?: string;
  howToFind?: string;
  topic?: number;
  activityTopicTitle?: string;
  isOnline: boolean;
  requestCoOrga: boolean;
  coOrganizerGifts: string[];
  coOrganizerConditions: string[];
  helpForOrganizers: boolean;
  peopleLanguageIsSelected: boolean;
  peopleLanguageOptions: string[];
  optionalFeaturesIsSelected: boolean;
  optionalFeaturesOptions: string[];
  featuredImageIndex?: number;
  mainActivityImageUrl?: string;
}

export interface Activity {
  _id: string;
  basicInfo: BasicInfo;
  schedule: Schedule;
  location?: Location;
  social: Social;
  restrictions: Restrictions;
  links: Links;
  features: Features;
}

export interface ActivityState {
  activities: Activity[];
  currentActivity: Activity | null;
  currentImage: string | null; // Base64 string for single image retrieval
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface CreateActivityPayload {
  title: string;
  description: string;
  author: string;
  date: string;
  startTime: Time;
  endTime?: Time;
  createActivityType?: string;
  addressOnlyForAttendees?: boolean;
  inviteCommunity?: boolean;
  buyTicketsLink?: string;
  friendsNumber?: number;
  requestCoOrga?: boolean;
  location?: Location;
  ages?: string[];
  ageRestriction?: boolean;
  attendeesValidation?: boolean;
  attendeeLimit?: number;
  hasPrice?: boolean;
  price?: number;
  ticketLink?: string;
  images?: File[];
  externalImageUrl?: string;
  infoLine?: string;
  howToFind?: string;
  topic?: number;
  activityTopicTitle?: string;
  isOnline?: boolean;
  attendees?: string[];
  waitingList?: string[];
  allowGuests?: boolean;
  allowPhoneNumberDisplay?: boolean;
  friendsOnly?: boolean;
  selectPeople?: boolean;
  repeatEvent?: boolean;
  repeatGroupId?: string;
  repeatEventFrequency?: string;
  repeatEventDays?: string[];
  repeatEventEndDate?: string;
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
  communityOptionIsSelected?: boolean;
  communityMeDistance?: number;
  communityMeetingPointDistance?: number;
  peopleLanguageIsSelected?: boolean;
  peopleLanguageOptions?: string[];
  optionalFeaturesIsSelected?: boolean;
  optionalFeaturesOptions?: string[];
  manageParityIsSelected?: boolean;
  manageParityMalePercentage?: number;
  manageParityInfoLine?: string;
  manageParityFriendsAllowed?: number;
}

export interface GetActivityByIdPayload {
  id: string;
  fields?: string;
}

export interface GetAllActivitiesPayload {
  fields?: string;
  skip?: number;
  limit?: number;
}

export interface GetActivityImagesPayload {
  id: string;
  filename?: string;
}

export interface UpdateActivityPayload {
  id: string;
  basicInfo?: Partial<BasicInfo>;
  schedule?: Partial<Schedule>;
  location?: Partial<Location>;
  social?: Partial<Social>;
  restrictions?: Partial<Restrictions>;
  links?: Partial<Links>;
  features?: Partial<Features>;
  addressOnlyForAttendees?: boolean;
  inviteCommunity?: boolean;
  friendsNumber?: number;
}

export interface UpdateActivityImagesPayload {
  id: string;
  images?: File[];
  imagesToDelete?: string[];
  imageToUpdate?: string;
  updateImage?: File;
  selectedImage?: string;
}

export interface SelectMainActivityImagePayload {
  id: string;
  selectedImage: string;
}

export interface DeleteActivityPayload {
  id: string;
}

export interface DeleteRecurrentActivitiesPayload {
  repeatGroupId: string;
}

export interface DeleteActivityImagesPayload {
  id: string;
  filenames?: string[];
}

export interface JoinActivityPayload {
  id: string;
  userId: string;
  inWaitingList: boolean;
}

export interface AddCoOrganizerPayload {
  id: string;
  userId: string;
}

export interface ApproveCoOrganizersPayload {
  id: string;
  approved: Record<string, string>;
}

export interface ApproveWaitingListUsersPayload {
  id: string;
  approved: Record<string, string>;
}

export interface CreateRecurrentActivitiesPayload {
  id: string;
  repeatGroupId: string;
}

export interface ApiResponse<T> {
  message: string;
  action?: string;
  data?: T;
  error?: string;
  statusCode?: number;
  success?: boolean;
}