import React, {createContext, useState, useContext} from 'react';
import {Platform} from 'react-native';

interface WebDrawerContextType {
    isOpen: boolean;
    toggleDrawer: () => void;
}

const WebDrawerContext = createContext<WebDrawerContextType | undefined>(undefined);

interface WebDrawerProviderProps {
    children: React.ReactNode;
}

export const WebDrawerProvider: React.FC<WebDrawerProviderProps> = ({children}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => {
    if (Platform.OS === 'web') {
      setIsOpen(!isOpen);
    } else {
      console.log('Drawer toggle not available on mobile');
    }
  };

  const value = {isOpen, toggleDrawer};

  return <WebDrawerContext.Provider value={value}>{children}</WebDrawerContext.Provider>;
};

export const useWebDrawer = (): WebDrawerContextType => {
    const context = useContext(WebDrawerContext);
    if (!context) {
        throw new Error('useWebDrawer must be used within a WebDrawerProvider');
    }
    return context;
};
