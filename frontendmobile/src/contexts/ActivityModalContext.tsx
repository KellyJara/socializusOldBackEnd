// FR gère un composant de fenêtre modale de chat (FrameFigma025A,025,025B)
// EN This script manages a chat modal component (FrameFigma025A,025,025B)
import React, { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from 'react';

interface ActivityModalContextProps {
  isActivityModalVisible: boolean,
  openActivityModal: () => void,
  closeActivityModal: (_onCloseCallback: () => void) => void,
  activityModalOpen: boolean,
  setActivityModalOpen: Dispatch<SetStateAction<boolean>>
}

const ActivityModalContext = createContext<ActivityModalContextProps | undefined>(undefined);

export const useActivityModal = (): ActivityModalContextProps => {
  const context = useContext(ActivityModalContext)
  if (!context) {
    throw new Error('useError must be used within a ErrorProvider');
  }
  return context;
};


export const ActivityModalProvider = ({ children }: { children: ReactNode }) => {
  const [isActivityModalVisible, setIsActivityModalVisible] = useState(false);

  const openActivityModal = () => {
    console.log('Modal will be visible:', true);
    setIsActivityModalVisible(true);
  };

  const closeActivityModal = (onCloseCallback: () => void) => {
    setIsActivityModalVisible(false);
    if (onCloseCallback) {
      onCloseCallback(); // Exécute la fonction de rappel après avoir fermé le modal
    }
  };

  const [activityModalOpen, setActivityModalOpen] = useState(false);

  return <ActivityModalContext.Provider value={{
    isActivityModalVisible,
    openActivityModal,
    closeActivityModal,
    activityModalOpen,
    setActivityModalOpen
  }}>
    {children}
    </ActivityModalContext.Provider>;
};
