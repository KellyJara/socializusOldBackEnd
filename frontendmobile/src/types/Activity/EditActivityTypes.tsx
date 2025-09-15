export interface EditClassicOrStepByStepActivityScreenProps {
    onNextStep:(_sliderValue:number, _selectedQuestion:string)=>void, setHeaderTitle:(_title:string)=>void 
// Paramètre en underscore devant(exemple: _title) car utile dans un autre fichier mais détécté comme erreur par Eslint car pas utilisé ici
  }

export interface EditActivityLocationSectionProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}

export interface EditActivityInviteMorePeopleScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}

export interface EditActivityLocationScreenProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, setButLoc:(_butLoc:string)=>void, setIsError:(_value:boolean) => void
}

export interface EditActivityCustomizingStepsScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface EditActivityHelpForOrganizersScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
  }
  
export interface EditActivityPremiumFeaturesScreenProps {
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
  }

export interface EditActivityAmbassadorFeaturesScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface EditActivityTopicScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface EditActivityManageParticipationScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface EditActivityAddressOfStepsScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, sliderValue?:number, setHeaderTitle:(_title:string)=>void
  }
  
export interface EditActivityDescriptionScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, resetSteps:()=>void
  }

