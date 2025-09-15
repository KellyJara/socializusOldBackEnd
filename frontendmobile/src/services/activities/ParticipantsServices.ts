import IActivity from "../../types/Activity/IActivity";
import IUser from "../../types/User/IUser";
import { userServices } from "../user/UserServices";
import { ActivityServices } from "./ActivityServices";

// Updated Service Functions
const getParticipants = (activity: IActivity, allUsers: IUser[]): IUser[] => {
  const participantsIds = activity.attendees;
  if (participantsIds?.length === 0) {
    return [];
  } else {
    return allUsers.filter((user) => participantsIds?.includes(user._id));
  }
};

const getParticipantById = (allUsers: IUser[], id: string): IUser | undefined => {
  return allUsers.find((user) => user._id === id);
};
const isUserParticipate = (activity: IActivity | null | undefined, userId: string): boolean => {
  return Array.isArray(activity?.attendees) && activity.attendees?.includes(userId);
};

const joinWaitingList = async (
  activity: IActivity,
  userId: string,
  setActivityView: (_activity: IActivity) => void,
  setModalWaitingListVisible: (_visible: boolean) => void
): Promise<void> => {
  try {
    await ActivityServices.updateActivity(activity._id, { ...activity, waitingList: [...activity?.waitingList ?? [], userId] });
    setActivityView({ ...activity, waitingList: [...activity?.waitingList ?? [], userId] });
    setModalWaitingListVisible(false);
  } catch (error) {
    console.log('Error joining waiting list', error);
  }
};

const leaveWaitingList = async (
  activity: IActivity,
  userId: string,
  setActivityView: (_activity: IActivity) => void,
  setModalWaitingListVisible: (_visible: boolean) => void,
  isAuthor?: boolean,
): Promise<void> => {

  if(isAuthor){
  const waitingListArray = activity?.waitingList?.filter((id) => id !== userId);
  const currentUnapproved = activity?.unApprovedUsers || [];
  const unapprovedListArray = currentUnapproved.includes(userId)
    ? currentUnapproved
    : [...currentUnapproved, userId];
  try {
    await ActivityServices.updateActivity(activity._id, { ...activity, waitingList: waitingListArray,unApprovedUsers:unapprovedListArray });
    setActivityView({ ...activity, waitingList: waitingListArray,unApprovedUsers:unapprovedListArray });
    setModalWaitingListVisible(false);
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }

  } else {
     const waitingListArray = activity?.waitingList?.filter((id) => id !== userId);
  try {
    await ActivityServices.updateActivity(activity._id, { ...activity, waitingList: waitingListArray});
    setActivityView({ ...activity, waitingList: waitingListArray});
    setModalWaitingListVisible(false);
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }


  }

};

const leaveCoOrganisateurWaitingList = async (
  activity: IActivity,
  userId: string,
  setActivityView: (_activity: IActivity) => void,
  isAuthor?: boolean,
): Promise<void> => {
  if(isAuthor){
    const coOrganisateurWaitingListArray = activity?.coOrganizerRequests?.filter((id) => id !== userId);
  const currentUnapproved = activity?.unApprovedUsers || [];
  if(activity.attendees?.includes(userId)){
     try {
    await ActivityServices.updateActivity(activity._id, { ...activity, coOrganizerRequests: coOrganisateurWaitingListArray});
    setActivityView({ ...activity, coOrganizerRequests: coOrganisateurWaitingListArray});
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }
    
  } else {
     const unapprovedListArray = currentUnapproved.includes(userId)
    ? currentUnapproved
    : [...currentUnapproved, userId];
  try {
    await ActivityServices.updateActivity(activity._id, { ...activity, coOrganizerRequests: coOrganisateurWaitingListArray,unApprovedUsers:unapprovedListArray });
    setActivityView({ ...activity, coOrganizerRequests: coOrganisateurWaitingListArray,unApprovedUsers:unapprovedListArray });
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }

  }
 
} else {
     const coOrganisateurWaitingListArray = activity?.coOrganizerRequests?.filter((id) => id !== userId);
 
  try {
    await ActivityServices.updateActivity(activity._id, { ...activity, coOrganizerRequests: coOrganisateurWaitingListArray });
    setActivityView({ ...activity, coOrganizerRequests: coOrganisateurWaitingListArray});
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }

}

  }
 

const isUserInWaitingList = (activity: IActivity, userId: string): boolean => {
  return activity?.waitingList?.includes(userId) ?? false;
};

const getParticipantwaitingList = (activity: IActivity, allUsers: IUser[]): IUser[] => {
  const participantsIds = activity.waitingList;
  if (participantsIds?.length === 0) {
    return [];
    // On retire le renvoi de string afin d'uniformiser les types, il faudra ajouter un message d'erreur directement dans ActivityDetailsAttendeesScreen
  } else {
    return allUsers.filter((user) => participantsIds?.includes(user._id));
  }
};

const getCoOrganizers = (activity: IActivity, allUsers: IUser[]): IUser[] => {
  const participantsIds = activity.coOrganizers;
  if (participantsIds?.length === 0) {
    // On retire le renvoi de string afin d'uniformiser les types, il faudra ajouter un message d'erreur directement dans ActivityDetailsAttendeesScreen
    return [];
  } else {
    return allUsers.filter((user) => participantsIds?.includes(user._id));
  }
};

const getCoOrganizersWaitingList = (activity: IActivity, allUsers: IUser[]): IUser[] => {
  const participantsIds = activity.coOrganizerRequests;
  if (participantsIds?.length === 0) {
    // On retire le renvoi de string afin d'uniformiser les types, il faudra ajouter un message d'erreur directement dans ActivityDetailsAttendeesScreen
    return [];
  } else {
    return allUsers.filter((user) => participantsIds?.includes(user._id));
  }
};

const getUnApprovedParticipants = (activity: IActivity, allUsers: IUser[]): IUser[] => {
  const participantsIds = activity.unApprovedUsers;
  if (participantsIds?.length === 0) {
    return [];
  } else {
    return allUsers.filter((user) => participantsIds?.includes(user._id));
  }
};
// 🇫🇷 Cette fonction permet de mettre un utilisateur dans la liste des participants écartés.
// 🇬🇧 This function adds a user to the list of excluded participants.
const leaveAttendeesList = async (
  activity: IActivity,
  userId: string,
  setActivityView: (_activity: IActivity) => void,
  
): Promise<void> => {
  const attendeesListArray = activity?.attendees?.filter((id) => id !== userId);
   const currentUnapproved = activity?.unApprovedUsers || [];
  const unapprovedListArray = currentUnapproved.includes(userId)
    ? currentUnapproved
    : [...currentUnapproved, userId];
  try {
    await ActivityServices.updateActivity(activity._id, { ...activity, attendees: attendeesListArray, unApprovedUsers:unapprovedListArray });
    setActivityView({ ...activity, attendees: attendeesListArray, unApprovedUsers: unapprovedListArray });
    
  } catch (error) {
    console.log('Error leaving attendees list', error);
  }
};


// 🇫🇷 Cette fonction permet de retirer un utilisateur de la liste des participants écartés.
// 🇬🇧 This function removes a user from the list of excluded participants.
const leaveUnapprovedList = async (
  activity: IActivity,
  userId: string,
  setActivityView: (_activity: IActivity) => void,
  
): Promise<void> => {
  const unapprovedListArray = activity?.unApprovedUsers?.filter((id) => id !== userId);
  
  try {
    await ActivityServices.updateActivity(activity._id, { ...activity, unApprovedUsers:unapprovedListArray });
    setActivityView({ ...activity,  unApprovedUsers: unapprovedListArray });
    
  } catch (error) {
    console.log('Error leaving unapproved list', error);
  }
};

// 🇫🇷 Cette fonction permet de bloquer un utilisateur en l'ajoutant à la liste noire (blacklist).
// 🇬🇧 This function allows you to block a user by adding them to the blacklist.
const leaveUnapprovedListAndBlock = async (
  userId: string,
  participantId: string
): Promise<void> => {
  try {
    // 🔍 Récupérer l'utilisateur
    const user = await userServices.getUserById(userId);

    // 🔍 Récupérer les activités de l'utilisateur    // 🔍 Récupérer l'utilisateur
    const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;

    const data = await ActivityServices.getActivities(userId, isAdmin);

    if (!data || !data.activities || !Array.isArray(data.activities)) {
      console.warn("Aucune activité trouvée.");
      return;
    }

    const activities = data.activities;
    // Pour chaque activité, ajouter participantId dans unApprovedUsers s'il n'y est pas déjà
    for (const activity of activities) {

      if(activity.author === userId ) {
      const currentUnapproved: string[] = activity.unApprovedUsers || [];

            const isAlreadyUnapproved = currentUnapproved.includes(participantId);
            const updatedUnapprovedList = isAlreadyUnapproved
              ? currentUnapproved
              : [...currentUnapproved, participantId];

            await ActivityServices.updateActivity(activity._id, {
              unApprovedUsers: updatedUnapprovedList,
            });
      }
    }
  } catch (error) {
    console.error('❌ Erreur lors du blocage et ajout à la liste non approuvée :', error);
  }
};


// 🇫🇷 Cette fonction permet de débloquer un utilisateur en le retirant de la liste noire (blacklist).
// 🇬🇧 This function allows you to unblock a user by removing them from the blacklist.
const leaveUnapprovedListAndUnBlock = async (
  userId: string,
  participantId: string,
  activityView?: IActivity
): Promise<void> => {
  try {
    const user = await userServices.getUserById(userId);

    const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;

    const data = await ActivityServices.getActivities(userId,isAdmin);

    if (!data || !data.activities) {
      console.warn("Aucune activité trouvée.");
      return;
    }

     const activities = data.activities;

    const filteredActivities = activities.filter((activity: IActivity)  => activity._id !== activityView?._id);

    for (const activity of filteredActivities) {

      if(activity.author === userId) {
      const unapprovedListArray = activity?.unApprovedUsers?.filter((id: string) => id !== participantId);
      
      await ActivityServices.updateActivity(activity._id, {
        ...activity,
        unApprovedUsers: unapprovedListArray,
      });
      }
      
    }
  } catch (error) {
    console.log('Erreur lors du blocage et ajout à la liste non approuvée :', error);
  }
};


export const ParticipantsServices = {
  getParticipants,
  getParticipantById,
  isUserParticipate,
  joinWaitingList,
  leaveWaitingList,
  isUserInWaitingList,
  getParticipantwaitingList,
  getCoOrganizers,
  getCoOrganizersWaitingList,
  getUnApprovedParticipants,
  leaveAttendeesList,
  leaveUnapprovedList,
  leaveUnapprovedListAndBlock,
  leaveUnapprovedListAndUnBlock,
  leaveCoOrganisateurWaitingList,
};
