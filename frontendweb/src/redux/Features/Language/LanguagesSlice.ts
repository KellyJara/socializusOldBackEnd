import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { translationsMap } from './Languages';
import { TranslationObject } from './TranslationsType';

type LanguageActionPayload = {
	id: string
	value: string
};

interface LanguageStateType {
	language: string,
	bigram: string,
	translations: TranslationObject,
};

const initialState: LanguageStateType = {
	language: 'en',
	bigram: 'En',
	translations: translationsMap.En,
}

const LanguageSlice = createSlice({
	name: 'language',
	initialState,
	reducers: {
		changeLanguage: (state, action: PayloadAction<LanguageActionPayload>) => {
  			state.language = action.payload.value.toLowerCase(); // 'en', 'fr'
			state.bigram = action.payload.value;
			state.translations = translationsMap[action.payload.value];
		}
	}
});

export default LanguageSlice;