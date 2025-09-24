import {Activity} from "../../redux/Features/Activity/activityTypes";
//import { ActivityServices } from "./ActivityServices";
import AsyncStorage from "@react-native-async-storage/async-storage";


// Define the UserAccountService type
/*
interface UserAccountService {
    getUserId: () => Promise<string | null>;
}*/

// Get the array of interested user IDs from an activity
const getInterestedArray = (activity: Activity): string[] => {
    return activity.social.interested || []; // Return an empty array if 'interested' is undefined
};

// Add the user ID to the array of interested users for an activity
const addUserIdToInterestedArray = async (activity: Activity): Promise<string[] | void> => {
    try {
        const userId = await AsyncStorage.getItem('userId');
        
        // Check if userId or activity._id is null
        if (!userId || !activity._id) {
            throw new Error('User ID or Activity ID is null');
        }

        if (!activity.social.interested) {
            activity.social.interested = []; // Ensure 'interested' is defined
        }
        if (activity.social.interested.includes(userId)) {
            return; // User already in the interested list
        }
        const updatedActivity: Activity = {
            ...activity,
            interested: [...activity.social.interested, userId]
        };
        console.log('-------- Interrested Services -------');
        console.log('Updated Activity:', updatedActivity);
        console.log('activity_id',activity._id);
    } catch (error) {
        console.error('Error adding interested:', error);
    }
};

// Export InterestedServices
export const InterestedServices = {
    getInterestedArray,
    addUserIdToInterestedArray
};
