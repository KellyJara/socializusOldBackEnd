import { AppDispatch } from '../redux/Store';
import { fetchOrSaveChatUser } from '../redux/chatFeatures/chat/userChat/features/chatActions';
import { socketService } from '../socketsServices/socketService';
import IUser from '../types/User/IUser';

// 🇫🇷 Synchronise les données utilisateur avec ChatNovaService et initialise la connexion Socket.IO.
// 🇬🇧 Synchronizes user data with ChatNovaService and initializes the Socket.IO connection.
export const syncUserWithChatService = async (userData: IUser, token: string, dispatch: AppDispatch) => {
  try {
    console.log('ChatIntegrationService: Synchronizing user with ChatNovaService:', userData._id);
    // Dispatch fetchOrSaveChatUser to create or update user in ChatNovaService
    await dispatch(fetchOrSaveChatUser({
      userId: userData._id,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName || '',
      pseudo: userData.userName, // Map IUser.userName to UserDto.pseudo
      role: userData.roleApp || 'basicUser', // Use roleApp directly
    })).unwrap();
    // Set dispatch before initializing socket
    socketService.setDispatch(dispatch);
    // Initialize Socket.IO connection
    await socketService.initialize(
      userData._id,
      userData.email, // Passe le vrai email
      userData.firstName,
      userData.lastName || '',
      userData.roleApp // Use roleApp directly, aligned with socketService
    );
    console.log('ChatIntegrationService: User synchronized and Socket.IO initialized');
  } catch (error) {
    console.error('ChatIntegrationService: Error synchronizing user:', error);
  }
};