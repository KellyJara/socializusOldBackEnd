import IActivity from "../../types/Activity/IActivity";
//import { ActivityServices } from "./ActivityServices";
import AsyncStorage from "@react-native-async-storage/async-storage";


// Define the UserAccountService type
/*
interface UserAccountService {
    getUserId: () => Promise<string | null>;
}*/

// Get the array of interested user IDs from an activity
const getInterestedArray = (activity: IActivity): string[] => {
    return activity.interested || []; // Return an empty array if 'interested' is undefined
};

// Add the user ID to the array of interested users for an activity
const addUserIdToInterestedArray = async (activity: IActivity): Promise<string[] | void> => {
    try {
        const userId = await AsyncStorage.getItem('userId');
        
        // Check if userId or activity._id is null
        if (!userId || !activity._id) {
            throw new Error('User ID or Activity ID is null');
        }

        if (!activity.interested) {
            activity.interested = []; // Ensure 'interested' is defined
        }
        if (activity.interested.includes(userId)) {
            return; // User already in the interested list
        }
        const updatedActivity: IActivity = {
            ...activity,
            interested: [...activity.interested, userId]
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
