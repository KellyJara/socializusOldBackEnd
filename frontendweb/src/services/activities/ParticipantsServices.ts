import {Activity} from "../../redux/Features/Activity/activityTypes";
import {User} from '../../redux/Features/Users/userTypes';
import { userServices } from "../user/UserServices";
import { ActivityServices } from "./ActivityServices";

// Updated Service Functions
const getParticipants = (activity: Activity, users: User[]): User[] => {
  const participantsIds = activity.social.attendees;
  if (participantsIds?.length === 0) {
    return [];
  } else {
    return users.filter((user) => participantsIds?.includes(user._id));
  }
};

const getParticipantById = (users: User[], id: string): User | undefined => {
  return users.find((user) => user._id === id);
};
const isUserParticipate = (activity: Activity | null | undefined, userId: string): boolean => {
  return Array.isArray(activity?.social.attendees) && activity.social.attendees?.includes(userId);
};

const joinWaitingList = async (
  activity: Activity,
  userId: string,
  setActivityView: (_activity: Activity) => void,
  setModalWaitingListVisible: (_visible: boolean) => void
): Promise<void> => {
  try {
    await ActivityServices.updateActivity(activity._id, { 
      social: {...activity.social, 
        waitingList: [...activity.social.waitingList, userId],
       
  },
});
    setActivityView({ 
      ...activity, 
      social: {
        ...activity.social,
        waitingList: [...activity.social.waitingList, userId],
   },
   });
    setModalWaitingListVisible(false);
  } catch (error) {
    console.log('Error joining waiting list', error);
  }
};

const leaveWaitingList = async (
  activity: Activity,
  userId: string,
  setActivityView: (_activity: Activity) => void,
  setModalWaitingListVisible: (_visible: boolean) => void,
  isAuthor?: boolean,
): Promise<void> => {

  if(isAuthor){
  const waitingListArray = activity?.social.waitingList?.filter((id) => id !== userId);
  const currentUnapproved = activity?.social.unApprovedUsers || [];
  const unapprovedListArray = currentUnapproved.includes(userId)
    ? currentUnapproved
    : [...currentUnapproved, userId];
  try {
    await ActivityServices.updateActivity(activity._id, { 
    social:{  
    ...activity.social, 
    waitingList: waitingListArray,
    unApprovedUsers:unapprovedListArray 
    },
   });
    setActivityView({ 
      ...activity, 
      social: {
        ...activity.social,
        waitingList: waitingListArray,unApprovedUsers:unapprovedListArray},
       });
    setModalWaitingListVisible(false);
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }

  } else {
  const waitingListArray = activity.social.waitingList.filter((id) => id !== userId);

  try {
    await ActivityServices.updateActivity(activity._id, {
      social: {
        ...activity.social,
        waitingList: waitingListArray,
      },
    });

    setActivityView({
      ...activity,
      social: {
        ...activity.social,
        waitingList: waitingListArray,
      },
    });

    setModalWaitingListVisible(false);
  } catch (error) {
    console.log("Error leaving waiting list", error);
  }


  }

};

const leaveCoOrganisateurWaitingList = async (
  activity: Activity,
  userId: string,
  setActivityView: (_activity: Activity) => void,
  isAuthor?: boolean,
): Promise<void> => {
  if(isAuthor){
    const coOrganisateurWaitingListArray = activity?.social.coOrganizerRequests?.filter((id) => id !== userId);
  const currentUnapproved = activity?.social.unApprovedUsers || [];
  if(activity.social.attendees?.includes(userId)){
     try {
    await ActivityServices.updateActivity(activity._id, { 
      social:{
      ...activity.social, 
      coOrganizerRequests: coOrganisateurWaitingListArray,
     },
    });
    setActivityView({ 
      ...activity, 
      social: {
       ... activity.social,
      coOrganizerRequests: coOrganisateurWaitingListArray
     },
    });
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }
    
  } else {
     const unapprovedListArray = currentUnapproved.includes(userId)
    ? currentUnapproved
    : [...currentUnapproved, userId];
  try {
    await ActivityServices.updateActivity(activity._id, { 
    social:{
      ...activity.social, 
      coOrganizerRequests: coOrganisateurWaitingListArray,
      unApprovedUsers:unapprovedListArray,
   },
   });
    setActivityView({ ...activity,
    social:{
      ...activity.social,
     coOrganizerRequests: coOrganisateurWaitingListArray,unApprovedUsers:unapprovedListArray 
  },
});
  } catch (error) {
    console.log('Error leaving waiting list', error);
  }

  }
 
} else {
     const coOrganisateurWaitingListArray = activity?.social.coOrganizerRequests?.filter((id) => id !== userId);
 
 try {
  await ActivityServices.updateActivity(activity._id, {
    social: {
      ...activity.social,
      coOrganizerRequests: coOrganisateurWaitingListArray,
    },
  });

  setActivityView({
    ...activity,
    social: {
      ...activity.social,
      coOrganizerRequests: coOrganisateurWaitingListArray,
    },
  });
} catch (error) {
  console.log("Error leaving waiting list", error);
}

}

  }
 

const isUserInWaitingList = (activity: Activity, userId: string): boolean => {
  return activity?.social.waitingList!.includes(userId);
};

const getParticipantwaitingList = (activity: Activity, users: User[]): User[] => {
  const participantsIds = activity.social.waitingList;
  if (participantsIds?.length === 0) {
    return [];
    // On retire le renvoi de string afin d'uniformiser les types, il faudra ajouter un message d'erreur directement dans ActivityDetailsAttendeesScreen
  } else {
    return users.filter((user) => participantsIds?.includes(user._id));
  }
};

const getCoOrganizers = (activity: Activity, users: User[]): User[] => {
  const participantsIds = activity.social.coOrganizers;
  if (participantsIds?.length === 0) {
    // On retire le renvoi de string afin d'uniformiser les types, il faudra ajouter un message d'erreur directement dans ActivityDetailsAttendeesScreen
    return [];
  } else {
    return users.filter((user) => participantsIds?.includes(user._id));
  }
};

const getCoOrganizersWaitingList = (activity: Activity, users: User[]): User[] => {
  const participantsIds = activity.social.coOrganizerRequests;
  if (participantsIds?.length === 0) {
    // On retire le renvoi de string afin d'uniformiser les types, il faudra ajouter un message d'erreur directement dans ActivityDetailsAttendeesScreen
    return [];
  } else {
    return users.filter((user) => participantsIds?.includes(user._id));
  }
};

const getUnApprovedParticipants = (activity: Activity, users: User[]): User[] => {
  const participantsIds = activity.social.unApprovedUsers;
  if (participantsIds?.length === 0) {
    return [];
  } else {
    return users.filter((user) => participantsIds?.includes(user._id));
  }
};
// 🇫🇷 Cette fonction permet de mettre un utilisateur dans la liste des participants écartés.
// 🇬🇧 This function adds a user to the list of excluded participants.
const leaveAttendeesList = async (
  activity: Activity,
  userId: string,
  setActivityView: (_activity: Activity) => void,
  
): Promise<void> => {
  const attendeesListArray = activity?.social.attendees?.filter((id) => id !== userId);
   const currentUnapproved = activity?.social.unApprovedUsers || [];
  const unapprovedListArray = currentUnapproved.includes(userId)
    ? currentUnapproved
    : [...currentUnapproved, userId];
  try {
  await ActivityServices.updateActivity(activity._id, {
    social: {
      ...activity.social,
      attendees: attendeesListArray,
      unApprovedUsers: unapprovedListArray,
    },
  });

  setActivityView({
    ...activity,
    social: {
      ...activity.social,
      attendees: attendeesListArray,
      unApprovedUsers: unapprovedListArray,
    },
  });
} catch (error) {
  console.log("Error leaving attendees list", error);
}
};


// 🇫🇷 Cette fonction permet de retirer un utilisateur de la liste des participants écartés.
// 🇬🇧 This function removes a user from the list of excluded participants.
const leaveUnapprovedList = async (
  activity: Activity,
  userId: string,
  setActivityView: (_activity: Activity) => void,
): Promise<void> => {
  const unapprovedListArray = activity?.social.unApprovedUsers?.filter(
    (id) => id !== userId
  );

  try {
    // Actualizamos solo la parte de social
    await ActivityServices.updateActivity(activity._id, {
      social: {
        ...activity.social,
        unApprovedUsers: unapprovedListArray,
      },
    });

    // Refrescamos el estado local con la versión corregida
    setActivityView({
      ...activity,
      social: {
        ...activity.social,
        unApprovedUsers: unapprovedListArray,
      },
    });
  } catch (error) {
    console.log("Error leaving unapproved list", error);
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
    const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser") ;

    const data = await ActivityServices.getActivities(userId, isAdmin);

    if (!data || !data.activities || !Array.isArray(data.activities)) {
      console.warn("Aucune activité trouvée.");
      return;
    }

    const activities = data.activities;
    // Pour chaque activité, ajouter participantId dans unApprovedUsers s'il n'y est pas déjà
    for (const activity of activities) {

      if(activity.basicInfo.author === userId ) {
      const currentUnapproved: string[] = activity.social.unApprovedUsers || [];

            const isAlreadyUnapproved = currentUnapproved.includes(participantId);
            const updatedUnapprovedList = isAlreadyUnapproved
              ? currentUnapproved
              : [...currentUnapproved, participantId];

            await ActivityServices.updateActivity(activity._id, {
              social: {
                ...activity.social,
                 unApprovedUsers: updatedUnapprovedList,
               },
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
  activityView?: Activity
): Promise<void> => {
  try {
    const user = await userServices.getUserById(userId);

    const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser") ;

    const data = await ActivityServices.getActivities(userId,isAdmin);

    if (!data || !data.activities) {
      console.warn("Aucune activité trouvée.");
      return;
    }

     const activities = data.activities;

    const filteredActivities = activities.filter((activity: Activity)  => activity._id !== activityView?._id);

    for (const activity of filteredActivities) {

      if(activity.basicInfo.author === userId) {
      const unapprovedListArray = activity?.social.unApprovedUsers?.filter((id: string) => id !== participantId);
      
      await ActivityServices.updateActivity(activity._id, {
        social:{
        ...activity.social,
        unApprovedUsers: unapprovedListArray,
        },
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
