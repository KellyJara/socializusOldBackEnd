// Store qui centralise toutes les données de l'application dans des slices Redux Toolkit
import { configureStore, combineReducers,  } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LanguageSlice from './Features/Language/LanguagesSlice';
import AuthSlice from './Features/Auth/AuthSlice';
import UserSlice from './Features/User/UserSlice';
import ActivitiesSlice from './Features/Activities/AtivitiesSlice';
import LocationSlice from './Features/Location/LocationSlice';
interface AppReducerState {
  language: ReturnType<typeof LanguageSlice.reducer>,
  auth: ReturnType<typeof AuthSlice.reducer>,
  user: ReturnType<typeof UserSlice.reducer>,
  activities: ReturnType<typeof ActivitiesSlice.reducer>,
  location: ReturnType<typeof LocationSlice.reducer>,
}

type AppAction = {
  type: string
}

// Combinaison des reducers
const appReducer = combineReducers({
  language: LanguageSlice.reducer,
  auth: AuthSlice.reducer,
  user: UserSlice.reducer,
  activities: ActivitiesSlice.reducer,
  location: LocationSlice.reducer,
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
  whitelist: ['auth', 'user'], // Définir les slices à persister
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// Création du store Redux
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        warnAfter: 128, // Augmenter le temps avant l'alerte pour les stores volumineux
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
