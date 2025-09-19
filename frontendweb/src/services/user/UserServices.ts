import Axios, { setToken } from "../Axios/AxiosService";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {User} from '../../redux/Features/Users/userTypes';

const getUsers = () => {
  return Axios.get('/users');
};

const getAllUsers = async () => {
  try {
    const response = await Axios.get(`/users`);
    console.log("All Users called", response.data);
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
    const token = await AsyncStorage.getItem('authToken');
    console.log('getUserById: Token retrieved:', token ? 'Valid token' : 'No token');
    const options = {
      method: 'GET',
      url: `/users/${otherUserId}`,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
    const response = await Axios.request(options);
    console.log('User data fetched:', response.data._id);
    return response.data;
  } catch (error) {
    console.error('Error fetching user data:', error);
    return null;
  }
};

const getUserByFilter = async (users: User[], uId: string) => {
  return users.find(user => user._id === uId);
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
      return response.data;
    }).catch(error => {
      console.log('Failed to save profile on server', error.response);
      return false;
    });
  } catch (error) {
    console.error('Error while adding a user', error);
    return null;
  }
};

const _createUser = async (email: string, password: string, pseudo: string) => {
  try {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    formData.append('pseudo', pseudo);
    formData.append('roleApp', 'USER');
    const response = await addUser(formData);
    console.log('User created:', response);
    return response;
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
};

const updateUser = async (uId: string, data: object) => {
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
      return response.data;
    }).catch(error => {
      console.log('Failed to update profile on server', error.response);
      return false;
    });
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
    return await Axios.request(options).then(response => {
      console.log("User account deleted successfully");
      return response.data;
    }).catch(error => {
      console.error('Failed to delete user account:', error.response);
      return false;
    });
  } catch (error) {
    console.error('Error while modifying user data:', error);
    return null;
  }
};

const logUser = async (email: string, password: string) => {
  try {
    const options = {
      method: 'POST',
      url: '/login',
      headers: { 'Content-Type': 'application/json' },
      data: { email, password }
    };
    return await Axios.request(options).then(async loginResponse => {
      const loginData = loginResponse.data;
      console.log('Login response data:', loginData);
      if (loginData.authToken && loginData.user) {
        const userData = await getUserById(loginData.user._id);
        return {
          request: true,
          loginData: {
            ...loginData,
            roleApp: userData?.roleApp || 'USER'
          }
        };
      } else {
        return { request: true, loginData: null };
      }
    }).catch(error => {
      console.log("the error", error);
      if (error.response?.status === 401) {
        return { request: true, action: 'email' };
      } else {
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
    const email = await AsyncStorage.getItem('email');
    console.log('VerifyCode: Email retrieved:', email || 'No email');
    if (!email) {
      throw new Error('No email found in storage');
    }

    const options = {
      method: 'POST',
      url: '/verifyEmailExistingUser',
      headers: {
        'Content-Type': 'application/json',
      },
      data: { email, verificationCode },
    };

    const response = await Axios.request(options);
    const responseData = response.data;
    console.log('VerifyCode: Response data:', responseData);

    if (responseData.success && responseData.user) {
      // Stocker le token immédiatement
      if (responseData.authToken) {
        await AsyncStorage.setItem('authToken', responseData.authToken);
        setToken(responseData.authToken);
      }
      const userData = await getUserById(responseData.user._id);
      if (!userData) {
        console.error('Failed to fetch user data after verification');
        return { request: true, verif: false, error: 'Unable to fetch user data' };
      }
      return {
        request: true,
        verif: true,
        data: {
          ...responseData,
          user: userData,
          roleApp: userData?.roleApp || 'USER',
        },
      };
    } else {
      return { request: true, verif: false, error: 'Verification failed' };
    }
  } catch (error) {
    console.error('Error during verification process:', error);
    return { request: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
  }
};

const verifyNewUserCode = async (verificationCode: string) => {
  try {
    const email = await AsyncStorage.getItem('email');
    console.log('verifyNewUserCode: Email retrieved:', email || 'No email');
    if (!email) {
      throw new Error('No email found in storage');
    }
    const options = {
      method: 'POST',
      url: '/verifyEmail',
      headers: {
        'Content-Type': 'application/json',
      },
      data: { verificationCode }
    };
    console.log('verifyNewUserCode: Sending request with:', options);
    return await Axios.request(options).then(async response => {
      const responseData = response.data;
      console.log("verifyNewUserCode: Response data:", responseData);
      return {
        request: true,
        verif: responseData.message === 'Email verified successfully.',
        data: responseData
      };
    }).catch(error => {
      console.error("verifyNewUserCode: Error:", error);
      if (error.response?.status === 404) {
        return { request: true, verif: false, error: 'Verification code is invalid or has expired' };
      }
      return { request: true, action: 'connectionIssue', error: error.message };
    });
  } catch (error) {
    console.error('Error during new user verification process:', error);
    return { request: false, error };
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
      return response.data;
    }).catch(error => {
      console.log('Failed to update user profile image on server', error.response);
      return false;
    });
  } catch (error) {
    console.error('Error while updating user data:', error);
    return null;
  }
};

const addFriendPostRequest = async (userId: string, friendUserId: string) => {
  try {
    console.log("➡️ Envoi de la requête addFriend avec :", {
      userId,
      friendUserId
    });
    const response = await Axios.post(`/users/${userId}/addFriend`, {
      friendId: friendUserId,
    });
    return response.data;
  } catch (err) {
    console.error('❌ Erreur addFriendPostRequest:', err);
    return false;
  }
};

const shadowBanUser = async (userId: string) => {
  try {
    return await Axios.put(`/users/shadow-ban/${userId}`).then(response => response.data).catch(error => {
      console.error('Error shadow banning user:', error);
      return false;
    });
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
};

const addVisiteProfile = async (userId: string, friendUserId: string) => {
  try {
    const response = await Axios.post(`/users/${userId}/addVisiteProfile`, {
      friendId: friendUserId,
    });
    return response.data;
  } catch (err) {
    console.error('Erreur lors de la visite du profil :', err);
    throw err;
  }
};

export const updateUserPointsActivity = async (userId: string, updatePoints: string) => {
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

export const blockOrUnblockUser = async (action: string, userId: string, otherUserId: string) => {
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
  verifyNewUserCode,
  addFriendPostRequest,
  shadowBanUser,
  unBanUser,
  addVisiteProfile,
  updateUserPointsActivity,
  getSponsorshipCount,
  blockOrUnblockUser,
};