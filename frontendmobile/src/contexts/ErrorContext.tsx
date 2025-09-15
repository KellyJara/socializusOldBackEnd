// FR  gère les erreurs dans  application(FrameFigma004,007C,013,)
// EN  manages errors in THIS application

import React, { createContext, useState, useContext, ReactNode } from 'react';

interface ErrorContextProps {
  error: string,
  setError: (error: string) => void,
  clearError: Function
}

const ErrorContext = createContext<ErrorContextProps | undefined>(undefined);

export const useError = (): ErrorContextProps => {
  const context = useContext(ErrorContext)
  if (!context) {
    throw new Error('useError must be used within a ErrorProvider');
  }
  return context;
};

export const ErrorProvider = ({ children }: { children: ReactNode }) => {
  const [error, setError] = useState('');

  const clearError = () => setError('');

  return (
    <ErrorContext.Provider value={{ error, setError, clearError }}>{children}</ErrorContext.Provider>
  )

};



// <ErrorContext.Provider value= { { error, setError, clearError }
// }> { children } </ErrorContext.Provider>