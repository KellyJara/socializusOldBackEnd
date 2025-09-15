import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LanguageSlice from './Features/Language/LanguagesSlice';
import authSlice from './featuresNew/Auth/authSlice';
import userSlice from './featuresNew/Users/userSlice'; // Remplacé UserSlice par userSlice
import ActivitiesSlice from './Features/Activities/AtivitiesSlice';
import LocationSlice from './Features/Location/LocationSlice';
// chat features
import chatSlice from './chatFeatures/chat/chatSlice/chatSlice';
import userChatSlice from './chatFeatures/chat/userChat/userChatSlice';
import friendSlice from './chatFeatures/chat/friendSlice/friendSlice';
import notificationSlice from './chatFeatures/chat/notificationSlice/notificationSlice';
import commentChatSlice from './chatFeatures/chat/commentChat/commentChatSlice';
import postChatSlice from './chatFeatures/chat/postChat/postChatSlice';

interface AppReducerState {
  language: ReturnType<typeof LanguageSlice.reducer>;
  auth: ReturnType<typeof authSlice>;
  user: ReturnType<typeof userSlice>; // Corrigé pour userSlice
  activities: ReturnType<typeof ActivitiesSlice.reducer>;
  location: ReturnType<typeof LocationSlice.reducer>;
  // chat features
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
  user: userSlice, // Corrigé pour userSlice
  activities: ActivitiesSlice.reducer,
  location: LocationSlice.reducer,
  // chat features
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
  whitelist: ['auth', 'user', 'chat', 'userChat'],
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