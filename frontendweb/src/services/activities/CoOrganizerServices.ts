import IActivity from "../../types/Activity/IActivity";
import IUser from "../../types/User/IUser";
import Axios from "../Axios/AxiosService";
import { ActivityServices } from "./ActivityServices";

interface CoOrganizer {
  _id: number;
  firstName: string;
}

// Define the type for the setCoOrganizers function
type SetCoOrganizers = React.Dispatch<React.SetStateAction<CoOrganizer[]>>;

const getCoOrganizers = async (
  activity: IActivity,
  allUsers: IUser[],
  setCoOrganizers: SetCoOrganizers
): Promise<void> => {
  const arrayCoOrganizers = activity.coOrganizers;

  if (arrayCoOrganizers?.length === 0) {
    setCoOrganizers([]); // Set an empty array if there are no co-organizers
  } else {
    const coOrganizers = allUsers
      .filter(user => arrayCoOrganizers?.includes(user._id))
      .map(user => ({
        _id: parseInt(user._id, 10),  // Convert string ID to number
        firstName: user.firstName || '',  // Handle potential undefined firstName
      }));

    setCoOrganizers(coOrganizers);
  }
};

type SetSuccess = (_value: boolean) => void;

const sendCoOrganiserRequest = async (
  activityId: string,
  userId: string,
  setActivityView: (_activity: IActivity) => void,
  activity: IActivity,
   setSuccess: SetSuccess
): Promise<void> => {
  try {
    const response = await Axios.post(
      `/activities/${activityId}/co-organizers`,
      { userId }, // Don't stringify manually
      {
        headers: {
          'Content-Type': 'application/json', // Explicitly set JSON content type
        },
      }
    );

    if (response.status === 200) {
      console.log('Co-organiser request sent successfully');
      setSuccess(true);
        const updatedRequests = activity?.coOrganizerRequests
        ? [...activity.coOrganizerRequests, userId]
        : [userId];

      setActivityView({ ...activity, coOrganizerRequests: updatedRequests });
    }
  } catch (error) {
    console.error('Error sending co-organiser request:', error);
    setSuccess(false);
  }
};


const getActivtyData = async (activityId: string): Promise<IActivity | null> => {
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

const getRequestCoOrganizers = async (activity: IActivity): Promise<boolean> => {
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
