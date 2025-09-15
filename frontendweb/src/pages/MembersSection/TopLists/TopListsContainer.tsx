import React from 'react';
import { View } from 'react-native';
import TopListSection from './TopListSection';
import styles from './Styles/TopListsStyles';

const TopListsContainer = () => {
  return (
    <View style={styles.container}>
      <TopListSection title="Top Wings" />
      <TopListSection title="Top Star" />
    </View>
  );
};

export default TopListsContainer;
