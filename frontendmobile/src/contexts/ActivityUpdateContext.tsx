import React, { createContext, useState, useContext, ReactNode } from 'react';
import {Activity} from '../redux/Features/Activity/activityTypes';

interface ActivityUpdateContextType {
    newActivity: Activity | undefined,
    setNewActivity: (_activity: Activity) => void,
}

const ActivityUpdateContext = createContext<ActivityUpdateContextType | undefined>(undefined)

interface ActivityUpdateProviderProps {
    children: ReactNode;
}

export const ActivityUpdateProvider: React.FC<ActivityUpdateProviderProps> = ({ children }) => {
    const [newActivity, setActivity] = useState<Activity>();

    const setNewActivity = (activity: Activity) => {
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