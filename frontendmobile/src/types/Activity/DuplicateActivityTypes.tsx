export interface DuplicateClassicOrStepByStepActivityScreenProps {
    onNextStep:(_sliderValue:number, _selectedQuestion:string)=>void, setHeaderTitle:(_title:string)=>void 
// Paramètre en underscore devant(exemple: _title) car utile dans un autre fichier mais détécté comme erreur par Eslint car non utilisé ici
  }

export interface DuplicateActivityVipOrUserWithAStarScreenProps {
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
}

export interface DuplicateActivityLocationSectionProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}

export interface DuplicateActivityInviteMorePeopleScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}



export interface DuplicateActivityLocationScreenProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, setButLoc:(_butLoc:string)=>void, setIsError:(_value:boolean) => void
}

export interface DuplicateActivityCustomizingStepsScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface DuplicateActivityHelpForOrganizersScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
  }
  
export interface DuplicateActivityPremiumFeaturesScreenProps {
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
  }

export interface DuplicateActivityAmbassadorFeaturesScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface DuplicateActivityTopicScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface DuplicateActivityManageParticipationScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface DuplicateActivityAddressOfStepsScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, sliderValue?:number, setHeaderTitle:(_title:string)=>void
  }
  
export interface DuplicateActivityDescriptionScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }
