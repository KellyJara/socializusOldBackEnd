import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';

import styles from "./Styles/Web";

type TopBarProps = {
  tabs: string[];
  activeTab: string;
  onTabPress: (_tab: string) => void;
};

const TopBar: React.FC<TopBarProps> = ({tabs, activeTab, onTabPress}) => {
  return (
    <View style={styles.topBarContainer}>
      {tabs.map(tab => (
        <TouchableOpacity key={tab} style={[styles.tab, activeTab === tab && styles.activeTab]} onPress={() => onTabPress(tab)}>
          <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TopBar;
