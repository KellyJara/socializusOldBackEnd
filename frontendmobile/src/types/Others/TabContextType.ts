
//GB, The following type is used to defined the variables that  will be used to dynamically stock the real time data shared between pages and their corresponding tabBarIcon such pages as message, activity or notification  
//FR, Le type suivant est utilisé pour définir les variables qui seront utilisées pour stocker dynamiquement les données en temps réel partagées entre les pages et leur tabBarIcon correspondante, telles que les pages de messages, des activités ou des notifications.  


export interface TabLiveContextType {
    messages: {
        totalOfNewMessages: number
    }
}