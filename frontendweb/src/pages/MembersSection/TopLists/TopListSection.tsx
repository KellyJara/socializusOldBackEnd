import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from './Styles/TopListsStyles';

interface Props {
  title: string;
}

const TopListSection: React.FC<Props> = ({ title }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {/* Simulé : tu peux plus tard afficher les noms via une prop */}
      <View style={styles.rankingList}>
        {['Emma W.', 'Jack K.', 'Alex R.', 'Milenne.N', 'Giselle-may', 'Emma W.', 'Jack K.'].map((name, index) => (
          <Text key={index} style={styles.rankingItem}>
            {index + 1}. <Text style={index % 2 ? styles.blue : styles.pink}>{name}</Text>
          </Text>
        ))}
      </View>

      <Pressable style={styles.seeMoreButton}>
        <Text style={styles.seeMoreText}>see more</Text>
      </Pressable>
    </View>
  );
};

export default TopListSection;
