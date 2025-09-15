// FR gère les erreurs dans application(FrameFigma004,007C,013,)
// EN manages errors in THIS application

import React, { createContext, useState, useContext, ReactNode } from 'react';

interface ErrorContextProps {
  error: string;
  setError: (_error: string) => void;
  clearError: () => void;
  showError: (_message: string) => void; // Add showError here
}

const ErrorContext = createContext<ErrorContextProps | undefined>(undefined);

export const useError = (): ErrorContextProps => {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error('useError must be used within a ErrorProvider');
  }
  return context;
};

export const ErrorProvider = ({ children }: { children: ReactNode }) => {
  const [error, setError] = useState('');

  const clearError = () => setError('');

  // Implement the showError function
  const showError = (message: string) => {
    setError(message); // This will set the error state
    // You might also want to add logic here to display the error visually,
    // like a toast message or a temporary modal, which could then be cleared after a timeout.
    // For example:
    // setTimeout(() => clearError(), 5000); // Clear error after 5 seconds
  };

  return (
    <ErrorContext.Provider value={{ error, setError, clearError, showError }}>
      {children}
    </ErrorContext.Provider>
  );
};