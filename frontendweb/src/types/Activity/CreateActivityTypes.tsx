export interface CreateClassicOrStepByStepActivityScreenProps {
  onNextStep:(_sliderValue:number, _selectedQuestion:string)=>void, setHeaderTitle:(_title:string)=>void
}
export interface CreateClassicOrStepByStepActivityDesktopScreenProps {
  onNextStep:(_sliderValue:number, _selectedQuestion:string)=>void, setHeaderTitle:(_title:string)=>void
}
export interface CreateActivityDateAddressScreenProps {
  onNextStep:(_sliderValue:number, _selectedQuestion:string)=>void, setHeaderTitle:(_title:string)=>void
}

export interface CreateActivityVipOrUserWithAStarScreenProps {
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
}
export interface CreateActivityVIPAmbassadorScreenProps {
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string[]
}
export interface CreateActivityVIPScreenProps {
  setHeaderTitle:(_title:string)=>void, rolePremium:string[]
}

export interface CreateActivityLocationSectionProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}
export interface CreateActivityTopicDescriptionScreenProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}
export interface CreateActivityManageInviteScreenProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}
export interface CreateActivityInviteMorePeopleScreenProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}
export interface CreateActivityInviteScreenProps{
  setHeaderTitle:(_title:string)=>void
}

export interface CreateActivityLocationDesktopSectionProps{
  setHeaderTitle:(_title:string)=>void
}

export interface CreateActivityLocationScreenProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, setButLoc:(_butLoc:string)=>void, setIsError:(_value:boolean) => void
}
export interface CreateActivityLocationDesktopScreenProps{
  setHeaderTitle:(_title:string)=>void, setButLoc:(_butLoc:string)=>void, setIsError:(_value:boolean) => void
}

export interface CreateActivityCustomizingStepsScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface CreateActivityHelpForOrganizersScreenProps{
  onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
}
export interface CreateActivityHelpForOrganizersDesktopScreenProps{
  setHeaderTitle:(_title:string)=>void, rolePremium:string|null
}
  
export interface CreateActivityPremiumFeaturesScreenProps {
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
  }

export interface CreateActivityAmbassadorFeaturesScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }
export interface CreateActivityAmbassadorScreenProps{
    setHeaderTitle:(_title:string)=>void
  }

export interface CreateActivityTopicScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }

export interface CreateActivityManageParticipationScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
}

export interface CreateActivityManageScreenProps{
    setHeaderTitle:(_title:string)=>void
}

export interface CreateActivityNumberParticipationScreenProps{
    setHeaderTitle:(_title:string)=>void
}
export interface CreateActivityHelpScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void, rolePremium:string|null
}

export interface CreateActivityAddressOfStepsScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, sliderValue?:number, setHeaderTitle:(_title:string)=>void
  }
  
export interface CreateActivityDescriptionScreenProps{
    onNextStep:()=>void, onPrevStep:()=>void, setHeaderTitle:(_title:string)=>void
  }
