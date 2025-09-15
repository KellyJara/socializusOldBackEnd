import React, { createContext, useState, useContext, ReactNode } from 'react';
import IActivity from '../types/Activity/IActivity';

interface ActivityUpdateContextType {
    newActivity: IActivity | undefined,
    setNewActivity: (_activity: IActivity) => void,
}

const ActivityUpdateContext = createContext<ActivityUpdateContextType | undefined>(undefined)

interface ActivityUpdateProviderProps {
    children: ReactNode;
}

export const ActivityUpdateProvider: React.FC<ActivityUpdateProviderProps> = ({ children }) => {
    const [newActivity, setActivity] = useState<IActivity>();

    const setNewActivity = (activity: IActivity) => {
        setActivity(activity)
    }

    const contextValue: ActivityUpdateContextType = {
        newActivity,
        setNewActivity
    }

    return (
        <ActivityUpdateContext.Provider value={contextValue}>
            {children}
        </ActivityUpdateContext.Provider>
    )
}

export const useActivityUpdate = (): ActivityUpdateContextType => {
    const context = useContext(ActivityUpdateContext);
    if (context === undefined) throw new Error('useActivityUpdate must be within a ActivityUpdateProvider')
    return context;
}