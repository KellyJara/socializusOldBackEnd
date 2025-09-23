// FR Service pour gérer les co-organisateurs d'activités
// EN Service to manage activity co-organizers
import {Activity} from "../../redux/Features/Activity/activityTypes";
import {User} from "../../redux/Features/Users/userTypes";
import Axios from "../Axios/AxiosService";
import { ActivityServices } from "./ActivityServices";

interface CoOrganizer {
  _id: number;
  firstName: string;
}

// Define the type for the setCoOrganizers function
type SetCoOrganizers = React.Dispatch<React.SetStateAction<CoOrganizer[]>>;

const getCoOrganizers = async (
  activity: Activity,
  allUsers: User[],
  setCoOrganizers: SetCoOrganizers
): Promise<void> => {
  const arrayCoOrganizers = activity.social.coOrganizers;

  if (arrayCoOrganizers?.length === 0) {
    setCoOrganizers([]); // Set an empty array if there are no co-organizers
  } else {
    const coOrganizers = allUsers
      .filter(user => arrayCoOrganizers?.includes(user._id))
      .map(user => ({
        _id: parseInt(user._id, 10),  // EN Convert string ID to number - FR Convertir l'ID de chaîne en nombre
        firstName: user.profile.firstName || '',  // EN Handle potential undefined firstName - FR Gérer le cas où firstName est indéfini
      }));

    setCoOrganizers(coOrganizers);
  }
};

type SetSuccess = (_value: boolean) => void;

const sendCoOrganiserRequest = async (
  activityId: string,
  userId: string,
  setActivityView: (_activity: Activity) => void,
  activity: Activity,
   setSuccess: SetSuccess
): Promise<void> => {
  try {
    const response = await Axios.post(
      `/activities/${activityId}/co-organizers`,
      { userId }, // EN Don't stringify manually - FR Ne pas convertir en chaîne manuellement
      {
        headers: {
          'Content-Type': 'application/json', // Explicitly set JSON content type
        },
      }
    );

    if (response.status === 200) {
      console.log('Co-organiser request sent successfully');
      setSuccess(true);
        const updatedRequests = activity?.social.coOrganizerRequests
        ? [...activity.social.coOrganizerRequests, userId]
        : [userId];

      setActivityView({ ...activity, 
        social:{
        ...activity.social,
        coOrganizerRequests: updatedRequests}, });
    }
  } catch (error) {
    console.error('Error sending co-organiser request:', error);
    setSuccess(false);
  }
};


const getActivtyData = async (activityId: string): Promise<Activity | null> => {
  try {
    const response = await ActivityServices.getActivity(activityId);
    if (response.data) {
      return response.data;
    }
  } catch (error) {
    console.error(`Error fetching activity data for ID ${activityId}:`, error);
  }
  return null;
}

const getRequestCoOrganizers = async (activity: Activity): Promise<boolean> => {
  try {
    const response = await ActivityServices.getActivity(activity._id);
    if (response.data) {
      const coOrganizers = response.data.requestCoOrga;
      console.log('Co-organizer status:', coOrganizers);
      return coOrganizers;
    }
  } catch (error) {
    console.error(`Error fetching co-organizer status for activity ${activity._id}:`, error);
  }
  return false;
};

export const CoOrganizerServices = {
  getCoOrganizers,
  sendCoOrganiserRequest,
  getRequestCoOrganizers,
  getActivtyData,
};
