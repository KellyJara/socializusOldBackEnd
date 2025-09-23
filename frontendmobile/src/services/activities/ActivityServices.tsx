// FR Service pour gérer les activités créées par les utilisateurs ou admin
// EN Service to manage activities created by users or admin

import {Activity} from '../../redux/Features/Activity/activityTypes';
import {User} from '../../redux/Features/Users/userTypes';
import Axios from '../Axios/AxiosService';


const getActivities = async (userId: string, isAdmin: boolean) => {
	if (!userId) {
		return;
	}

	try {
		const response = await Axios.get(`/activities`);
		let activities: Activity[] = response.data;

		// Si l'utilisateur n'est pas admin, filtrer les activités shadow banned
		if (!isAdmin) {
			// On récupère les auteurs uniques
			const authorIds = Array.from(new Set(activities.map((activity) => activity.basicInfo.author)));

			// Récupérer les détails des auteurs
			const userDetailsResponse = await Axios.post(`/users/details`, {
				userIds: authorIds
			}, {
				headers: { 'Content-Type': 'application/json' }
			});

			const authorDetails: User[] = userDetailsResponse.data;

			// Mapper les états de shadowban par ID utilisateur
			const shadowBannedUserIds = new Set(
				authorDetails.filter(user => user.basicInfo.isShadowBanned).map(user => user._id)
			);

			// Appliquer le filtre final
			activities = activities.filter(
				activity =>
					// Garder si l'activité n'est pas shadowBanned
					(!activity.basicInfo.isShadowBanned && !shadowBannedUserIds.has(activity.basicInfo.author)) ||
					// OU si l'utilisateur est l'auteur de l'activité
					activity.basicInfo.author === userId
			);
		}

		const attendedActivities = activities.filter((activity: Activity) =>
			activity?.social.attendees?.includes(userId) ?? false
		);

		const networkUserIds = new Set();
		attendedActivities.forEach((activity: Activity) => {
			activity?.social.attendees?.forEach((attendeeId: string) => {
				if (attendeeId !== userId) {
					networkUserIds.add(attendeeId);
				}
			});
		});

		const networkUsers: User[] = await Axios.post(`/users/details`, {
			userIds: Array.from(networkUserIds)
		}, {
			headers: { 'Content-Type': 'application/json' }
		}).then(response => response.data);

		return {
			activities,
			userOrganisedActivities: activities.filter((activity: Activity) => activity.basicInfo.author === userId),
			userCoOrganisedActivities: activities.filter((activity: Activity) => activity?.social.coOrganizers?.includes(userId)),
			userAttendedActivities: attendedActivities,
			networkUsers
		};

	} catch (error) {
		console.error('Error fetching activities:', error);
		return false;
	}
};

const getActivity = (activityId: string) => {
	return Axios.get(`/activities/${activityId}`);
}

const createActivity = async (activityData: FormData) => {

	const options = {
		method: 'POST',
		url: `/activities`,
		headers: { 'Content-Type': 'multipart/form-data' },
		data: activityData
	};

	try {
		const response = Axios.request(options).then(response => response.data)
			.catch(error => {
				console.log("failed to create an activity ", error);
				return null
			});
		return response;
	} catch (error) {
		console.log("failed to create activity", error);
		return null;
	}
};


const deleteActivity = async (activityId: string) => {
	try {
		return await Axios.delete(`/activities/${activityId}`).then(response => response.data).catch(_error => false);
	} catch (error) {
		console.error('Error deleting activity:', error);
		return null;
	}
};

const deleteAllRecurringActivities = async (activityId: string) => {
	try {
		return await Axios.delete(`/activities/recurring/${activityId}`).then(response => response.data).catch(_error => false);
	} catch (error) {
		console.error('Error deleting all recurring activities:', error);
		return null;
	}
}

const addActivity = async (datas: Activity) => {
	console.log("add Activity");
	return await Axios.post(`/activities`, datas)
};

export const updateActivity = async (activityId: string, datas: Partial<Activity>) => {
    console.log(`Updating activity with ID: ${activityId}`, datas);
    
    try {
        const response = await Axios.put(`/activities/${activityId}`, datas);
        console.log("Activity updated successfully:", response.data);
        return response.data;
    } catch (error) {
        console.error("Failed to update activity:", error);
        throw error; // Relancer l'erreur pour que l'appelant puisse la gérer
    }
};	

// export const editRepeatActivity = async (activityId: string, activitygroupId: string, datas: FormData) => {
//     console.log(`Updating activity with ID: ${activityId}`, datas);
//     try {
//         const response = await Axios.put(`/activities/recurring/${activityId}/${activitygroupId}`, datas);
//         console.log("Activity updated successfully:", response.data);
//         return response.data;
//     } catch (error) {
//         console.error("Failed to update activity:", error);
//         throw error; // Relancer l'erreur pour que l'appelant puisse la gérer
//     }
// };	

const editRepeatActivity = async (activityId: string, activitygroupId: string, datas: FormData) => {
	//En, Clearly define the http request parameters and options before sending to prevent bad handling
	//Fr,  Définir clairement les  paramètres de la requête http et les options avant l'envoi pour éviter une mauvaise prise en charge
	const options = {
		method: 'PUT',
		url: `/activities/recurring/${activityId}/${activitygroupId}`,
		headers: { 'Content-Type': 'multipart/form-data' },
		data: datas
	};
	console.log(`Updating activity with ID: ${activityId}`, datas);

	try {
		const response = await Axios.request(options).then(response => response.data)
			.catch(error => {
				console.log("failed to edit activities ", error);
				return null
			});
		return response;
	} catch (error) {
		console.log("failed to edit activities", error);
		return null;
	}
}

const editActivity = async (activityId: string, datas: FormData) => {
	//En, Clearly define the http request parameters and options before sending to prevent bad handling
	//Fr,  Définir clairement les  paramètres de la requête http et les options avant l'envoi pour éviter une mauvaise prise en charge
	const options = {
		method: 'PUT',
		url: `/activitieOne/${activityId}`,
		headers: { 'Content-Type': 'multipart/form-data' },
		data: datas
	};

	try {
		const response = await Axios.request(options).then(response => response.data)
			.catch(error => {
				console.log("failed to edit an activity ", error);
				return null
			});
		return response;
	} catch (error) {
		console.log("failed to edit activity", error);
		return null;
	}
}

const shadowBanActivity = async (repeatGroupId: string) => {
	try {
		return await Axios.put(`/activities/shadow-ban/${repeatGroupId}`).then(response => response.data)
	} catch (error) {
		console.error('Error shadow banning activity:', error);
		return null;
	}
};

const unBanActivity = async (activityId: string) => {
	try {
		return await Axios.put(`/activities/un-ban/${activityId}`).then(response => response.data)
	} catch (error) {
		console.error('Error unbanning activity:', error);
		return null;
	}
}

const getActivitybyId = (activities: Activity[], activityId: string) =>
	activities.find((activity) => activity._id === activityId);

const getActivitybyName = (activities: Activity[], activityName: string) =>
	activities.find((activity) => activity.basicInfo.title === activityName);

export const ActivityServices = {
	createActivity,
	addActivity,
	deleteActivity,
	deleteAllRecurringActivities,
	updateActivity,
	editRepeatActivity,
	editActivity,
	getActivities,
	getActivity,
	getActivitybyId,
	getActivitybyName,
	shadowBanActivity,
	unBanActivity
};
