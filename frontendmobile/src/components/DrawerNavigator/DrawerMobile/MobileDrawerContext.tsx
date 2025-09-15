import React, { createContext, useState, useContext, ReactNode } from 'react';
import {Platform} from 'react-native';

interface MobileDrawerContextProps {
  isOpen: boolean;
  toggleDrawer: () => void;
}

const MobileDrawerContext = createContext<MobileDrawerContextProps | undefined>(undefined);

interface MobileDrawerProviderProps {
  children: ReactNode;
}
// FR : Fournit un contexte pour gérer l'état du tiroir (drawer) mobile.
//      Permet d'ouvrir ou fermer le drawer uniquement sur mobile (pas sur le web).
//      Utilise un state local isOpen et une fonction toggleDrawer pour basculer l'état.

// EN: Provides a context to manage the mobile drawer state.
//     Allows opening or closing the drawer only on mobile platforms (not on web).
//     Uses a local isOpen state and a toggleDrawer function to switch the drawer state.

export const MobileDrawerProvider: React.FC<MobileDrawerProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

   const toggleDrawer = () => {
       if (Platform.OS !== 'web') {
         setIsOpen(!isOpen);
       } else {
         console.log('Drawer toggle not available on web');
       }
     };

     
  const value = { isOpen, toggleDrawer };

  return <MobileDrawerContext.Provider value={value}>{children}</MobileDrawerContext.Provider>;
};

export const useMobileDrawer = (): MobileDrawerContextProps => {
  const context = useContext(MobileDrawerContext);
  if (context === undefined) {
    throw new Error('useMobileDrawer must be used within a MobileDrawerProvider');
  }
  return context;
};
