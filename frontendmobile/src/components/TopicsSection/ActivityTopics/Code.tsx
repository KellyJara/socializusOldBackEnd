// FR affiche une liste d'icônes d'activité avec des titres associés
// EN Display a list of activity Vectors with associated titles 

import React, { useState } from "react";
import { View, Text, Pressable, Platform } from "react-native";
import { activitiesIcon } from "../../../constants/VectorsOnOff/ActivityListIcon";

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const ActivityTopics: React.FC = () => {
    const [selectedTopics, setSelectedTopics] = useState<(number | string)[]>([]);

    const handlePress = (id: number | string) => {

        // Assurez-vous que 'id' est au format attendu (nombre ou chaîne)
        const topicId = id.toString(); // Convertissez en chaîne si nécessaire
        console.log(topicId)
        selectedTopics.includes(topicId) ? selectedTopics.filter(existingId=> existingId!== topicId): setSelectedTopics([...selectedTopics, topicId])
    };

    return (
        <View style={styles.activityIconContainer}>
            {activitiesIcon.map((activity) => {
                const isSelected = selectedTopics.includes(activity.id.toString());
                return (
                    <View style={styles.activityView} key={activity.id}>
                        <Pressable
                            style={[
                                styles.activityCard,
                                { backgroundColor: selectedTopics.includes(activity.id.toString()) ? "#59c09b" : "white" },
                            ]}
                            onPress={()=>handlePress(activity.id)}
                        >
                            {isSelected ? activity.activityIconOn : activity.activityIconOff}
                            <Text
                            style={[
                                styles.activityTitle,
                                {
                                    fontWeight: isSelected ? "bold" : "400",
                                    color: isSelected ? "white" : "black",
                                },
                            ]}
                        >
                            {activity.activityTitle}
                        </Text>
                        </Pressable>
                        
                    </View>
                )

            })}

            
        </View>
    )
}

export default ActivityTopics;
