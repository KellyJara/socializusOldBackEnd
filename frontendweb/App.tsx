import { Provider as ReduxProvider } from 'react-redux';
import { registerTranslation } from 'react-native-paper-dates';
import { ActivityModalProvider } from './src/contexts/ActivityModalContext';
import { ErrorProvider } from './src/contexts/ErrorContext';
import { ActivityUpdateProvider } from './src/contexts/ActivityUpdateContext';
import store from './src/redux/Store';
import AppWeb from './src/navigation/Navigator';

registerTranslation('fr', {
  save: 'Sauvegarder',
  selectSingle: 'Sélectionner la date',
  selectMultiple: 'Sélectionner les dates',
  selectRange: 'Sélectionner la période',
  dateIsDisabled: 'La date est désactivée',
  previous: 'Précédent',
  next: 'Suivant',
  typeInDate: 'Entrez la date',
  pickDateFromCalendar: 'Choisissez la date à partir du calendrier',
  close: 'Fermer',
  hour: '',
  minute: '',
  notAccordingToDateFormat: inputFormat => `Le format de la date doit être : ${inputFormat}`,
  mustBeHigherThan: function (date: string): string {
    return 'Doit être supérieur à';
  },
  mustBeLowerThan: function (date: string): string {
    return 'Doit être inférieur à';
  },
  mustBeBetween: function (startDate: string, endDate: string): string {
    return 'Doit être entre';
  },
});

const App = () => {
  return (
    <ReduxProvider store={store}>
      <ErrorProvider>
        <ActivityModalProvider>
          <ActivityUpdateProvider>
            <AppWeb />
          </ActivityUpdateProvider>
        </ActivityModalProvider>
      </ErrorProvider>
    </ReduxProvider>
  );
};

export default App;