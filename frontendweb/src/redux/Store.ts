import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LanguageSlice from './Features/Language/LanguagesSlice';
import authSlice from './Features/Auth/authSlice'; // Mis à jour : de featuresNew/Auth à Features/Auth
import userSlice from './Features/Users/userSlice'; // Mis à jour : de featuresNew/Users à Features/Users
import activitySlice from './Features/Activity/activitySlice'; // Remplacé ActivitiesSlice par activitySlice
import mapsSlice from './Features/Maps/mapsSlice'; // Remplacé LocationSlice par mapsSlice
import adminSlice from './Features/Admin/adminSlice'; // Ajouté
import mediaActivitiesSlice from './Features/MediaActivities/mediaActivitiesSlice'; // Ajouté
import mediaUserSlice from './Features/MediaUser/mediaUserSlice'; // Ajouté
import organisersRatingsSlice from './Features/OrganisersRatings/organisersRatingsSlice'; // Ajouté
import participantsRatingsSlice from './Features/ParticipantsRatings/participantsRatingsSlice'; // Ajouté
// chat features (inchangés)
import chatSlice from './chatFeatures/chat/chatSlice/chatSlice';
import userChatSlice from './chatFeatures/chat/userChat/userChatSlice';
import friendSlice from './chatFeatures/chat/friendSlice/friendSlice';
import notificationSlice from './chatFeatures/chat/notificationSlice/notificationSlice';
import commentChatSlice from './chatFeatures/chat/commentChat/commentChatSlice';
import postChatSlice from './chatFeatures/chat/postChat/postChatSlice';

interface AppReducerState {
  language: ReturnType<typeof LanguageSlice.reducer>;
  auth: ReturnType<typeof authSlice>;
  user: ReturnType<typeof userSlice>;
  activity: ReturnType<typeof activitySlice>; // Mis à jour : activities → activity
  maps: ReturnType<typeof mapsSlice>; // Mis à jour : location → maps
  admin: ReturnType<typeof adminSlice>;
  mediaActivities: ReturnType<typeof mediaActivitiesSlice>;
  mediaUser: ReturnType<typeof mediaUserSlice>;
  organisersRatings: ReturnType<typeof organisersRatingsSlice>;
  participantsRatings: ReturnType<typeof participantsRatingsSlice>;
  // chat features (inchangés)
  chat: ReturnType<typeof chatSlice>;
  userChat: ReturnType<typeof userChatSlice>;
  friend: ReturnType<typeof friendSlice>;
  notifications: ReturnType<typeof notificationSlice>;
  commentChat: ReturnType<typeof commentChatSlice>;
  postChat: ReturnType<typeof postChatSlice>;
}

type AppAction = {
  type: string
}

// Combinaison des reducers
const appReducer = combineReducers({
  language: LanguageSlice.reducer,
  auth: authSlice,
  user: userSlice,
  activity: activitySlice, // Mis à jour : activities → activity
  maps: mapsSlice, // Mis à jour : location → maps
  admin: adminSlice,
  mediaActivities: mediaActivitiesSlice,
  mediaUser: mediaUserSlice,
  organisersRatings: organisersRatingsSlice,
  participantsRatings: participantsRatingsSlice,
  // chat features (inchangés)
  chat: chatSlice,
  userChat: userChatSlice,
  friend: friendSlice,
  notifications: notificationSlice,
  commentChat: commentChatSlice,
  postChat: postChatSlice,
});

// Gestion de la réinitialisation du store
const rootReducer = (state: AppReducerState | undefined, action: AppAction) => {
  if (action.type === 'RESET_APP') {
    state = undefined;
  }
  return appReducer(state, action);
};

// Configuration de la persistance des données
const persistConfig = {
  key: 'socializus2024',
  storage: AsyncStorage,
  whitelist: ['auth', 'user', 'chat', 'userChat', 'activity', 'maps'], // Ajouté activity et maps pour la persistance
};

// Création du store Redux
const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        warnAfter: 128,
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
      immutableCheck: { warnAfter: 128 },
    }),
});

// Création du persistor pour Redux Persist
const persistor = persistStore(store);

// Types pour Redux
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Exportations
export { persistor };
export default store;
