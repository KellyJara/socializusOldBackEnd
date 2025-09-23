import Axios from "../Axios/AxiosService";
import {User} from "../../redux/Features/Users/userTypes";
//import UserBasics from "../../types/User/UserBasics";
// import * as axios from '../axios/index'


// Data type 
/*
type UpdateUserData = {
    [key: string]: string | number | boolean | string[] | number[] | undefined;
}; */ 


const getUsers = () => { // Fonction à supprimer
    return Axios.get('/users');
};



const getAllUsers = async () => {
    try {
        const response = await Axios.get(`/users`);
        console.log("All Users called",response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching user data:', error);
        return false;
    }
};

const getSponsorshipCount = async (userId: string) => {
    try {
        const response = await Axios.get(`/users/${userId}/sponsorshipCount`);
        return response.data;
    } catch (error) {
        console.error('Error fetching sponsorship count:', error);
        return null;
    }
};

const getUserById = async (otherUserId: string) => {
    if (!otherUserId) {
        console.log('Invalid user ID');
        return null;
    }
    try {
        const response = await Axios.get(`/users/${otherUserId}`);
        console.log('User data fetched :', response.data._id);
        return response.data;
    } catch (error) {
        console.log('Error fetching user data:', error);
        return null;
    }
};


const getUserByFilter = async (users: User[], uId: string) => {
    return users.find(user => user._id === uId); // return user object
};



const addUser = async (data: FormData) => {
    try {
        const options = {
            method: 'POST',
            url: `/users`,
            headers: { 'Content-Type': 'multipart/form-data' },
            data: data
        };

        return await Axios.request(options).then(response => {
            console.log("the user has been added");
            return response.data
        }).catch(error => {
            console.log('Failed to save profile on server', error.response);
            return false;
        });

    } catch (error) {
        console.error('Error while adding a user', error);
        return null;
    }
};

const updateUser = async (uId: string, data: object) => {
    // REECRIRE CETTE FONCTION

    console.log("data type", typeof data);

    try {
        const options = {
            method: 'PUT',
            url: `/users/${uId}`,
            headers: { 'Content-Type': 'application/json' },
            data: data
        };

        return await Axios.request(options).then(response => {
            console.log("the user has been updated");
            return response.data
        }).catch(error => {
            console.log('Failed to update profile on server', error.response);
            return false;
        });;

    } catch (error) {
        console.error('Error while updating user data:', error);
        return null;
    }
};

const deleteUser = async (uId: string) => {
    return Axios.delete(`/users/${uId}`);
};


const deleteUserAccount = async (deleteOptions: object, userId: string) => {
    try {
        const options = {
            method: 'DELETE',
            url: `/users/${userId}`,
            headers: { 'Content-Type': 'application/json' },
            data: { deleteOptions }
        };

        return await Axios.request(options).then(_response => true)
            .catch(_error => false);

    } catch (error) {
        console.error('Error while mofifying user data:', error);
        return null;
    }
};

const logUser = async (email: string, password: string) => {
    try {
        // Attempt to log in with the provided email and password
        const options = {
            method: 'POST',
            url: '/login',
            headers: { 'Content-Type': 'application/json' },
            data: { email, password }
        };

        return await Axios.request(options).then(loginResponse => {
            const loginData = loginResponse.data;
            //console.log('Login response data:', loginData);

            // If the login is successful, store the user data and navigate to the Activities screen
            if (loginData.authToken && loginData.user) {
                return { request: true, loginData };
            } else {
                return { request: true, loginData: null };
            }
        }
        ).catch(error => {
            console.log("the error", error)
            /*GB, Here when we get an 401 error from the server, that actually means the email does not exist in the bdd
                And we got a response wich is an object configured as : {  authenticationFailed: true }
            */
            /*FR, Ici nous obtenons une erreur 401 du serveur, cela signifie en fait que l'email n'existe pas dans la base de donnée
                et nous avons obtenu une reponse qui est l'objet configured comme suit :  {  authenticationFailed: true }
            */
            if (error.response.status === 401) {
                //GB, then we return an action if the email doesn't exist
                return { request: true, action: 'email' };
            } else {
                //GB, An issue must have happened when retreiving the data here probably when getting the password
                //FR, Un problème est survenu lors de la récuperation des données probablement du mot de passe
                return { request: true, action: 'connectionIssue' };
            }
        });

    } catch (error) {
        console.error('error in logUser function :', error);
        return { request: false, action: 'requestError', error };
    }
};

const VerifyCode = async (verificationCode: string) => {
    try {
        const options = {
            method: 'POST',
            url: '/verifyEmailExistingUser',
            headers: { 'Content-Type': 'application/json' },
            data: { verificationCode }
        };

        return await Axios.request(options).then(response => {

            const responseData = response.data;
            console.log("the response data ", responseData);
            if (responseData.success) {
                return { request: true, verif: true, data: responseData };
            } else {
                return { request: true, verif: false };
            }

        }).catch(error => {
            console.log("the error", error)
            return { request: true, action: 'connectionIssue' };
        });

    } catch (error) {
        console.error('Error during verification process:', error);
        return { request: false, error};
    }
};

const checkExistingEmail = async (email: string) => {
    const options = {
        method: 'POST',
        url: '/verifyExistingEmail',
        headers: { 'Content-Type': 'application/json' },
        data: { email }
    };

    return await Axios.request(options).then(response => response.data);
};


const updateUserProfileImage = async (userId: string, image: File) => {
    try {
        const formData = new FormData();
        formData.append('profileImage', image);
        const options = {
            method: 'PUT',
            url: `/users/${userId}/profileImage`,
            headers: { 'Content-Type': 'multipart/form-data' },
            data: formData
        };

        return await Axios.request(options).then(response => {
            console.log("the user profile image has been updated");
            return response.data
        }).catch(error => {
            console.log('Failed to update user profile image on server', error.response);
            return false;
        });

    } catch (error) {
        console.error('Error while updating user data:', error);
        return null;
    }
};


const shadowBanUser = async (userId: string) => {
	try {
		return await Axios.put(`/users/shadow-ban/${userId}`).then(response => response.data).catch(error => {
            console.error('Error shadow banning user:', error);
            return false;
        }
        );
	} catch (error) {
		console.error('Error shadow banning user:', error);
		return null;
	}
};

const unBanUser = async (userId: string) => {
	try {
		return await Axios.put(`/users/un-ban/${userId}`).then(response => response.data).catch(error => {
            console.error('Error unbanning user:', error);
            return false;
        });
	} catch (error) {
		console.error('Error unbanning user:', error);
		return null;
	}
}
//   🇫🇷 Met à jour les points de l'utilisateur lorsqu'il participe à une activité.
//    🇬🇧 Updates the user's points when they participate in an activity.

  export const updateUserPointsActivity = async (userId: string , updatePoints: string) => {
    try {
      const response = await Axios.post(
        `/users/${userId}/${updatePoints}`,
        {}, 
        {
          headers: { 'Content-Type': 'application/json' },
        }
      );
  
      console.log("✅ Points activity updated for user:", updatePoints);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating user points for activity:', error);
      return false;
    }
  };



  export const blockOrUnblockUser = async (action: string ,userId: string , otherUserId: string) => {
    try {
      const response = await Axios.post(
        `/users/${action}/${userId}/${otherUserId}`,
        {}, 
        {
          headers: { 'Content-Type': 'application/json' },
        }
      );
  
      return response.data;
    } catch (error) {
      console.error('❌ Error updating user points for activity:', error);
      return false;
    }
  };

  
export const userServices = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getUserByFilter,
    addUser,
    getAllUsers,
    deleteUserAccount,
    updateUserProfileImage,
    checkExistingEmail,
    logUser,
    VerifyCode,
    shadowBanUser,
    unBanUser,
    updateUserPointsActivity,
    getSponsorshipCount,
    blockOrUnblockUser
};