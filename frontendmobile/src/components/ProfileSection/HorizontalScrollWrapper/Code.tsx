import React from 'react';
import { ScrollView, ViewStyle, StyleProp } from 'react-native';

type Props = {
  children: React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
};

const HorizontalScrollWrapper = ({ children, contentContainerStyle, style }: Props) => {

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={contentContainerStyle}
      style={style}
    >
      {children}
    </ScrollView>
  );
};

export default HorizontalScrollWrapper;
