// src/pages/MessagesSection/ResponsiveMessages/Code.tsx

import React from 'react';
import {View, useWindowDimensions, Text} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';

import InboxScreen from '../InboxScreen/Code'; // Liste des messages
import PrivateMessageScreen from '../PrivateMessageScreen/Code';

import stylesDesktop from './Styles/StyleDesktop';
import stylesTablet from './Styles/StyleTablet';
import {useSelector} from 'react-redux';
import {RootState} from 'src/redux/Store';

const Stack = createStackNavigator();

const MessagesSplitView = () => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const styles = width <= 768 ? stylesTablet : stylesDesktop;

  return (
    <View style={styles.container}>
      <View style={styles.leftPane}>
        <View style={styles.privateMessageHelperContainer}>
          <Text style={styles.privateMessageHelperText}>{translations.JsonPrivateChatScreen.JsonPrivateMessageOnlyToFriends}</Text>
        </View>
        <InboxScreen />
      </View>
      <View style={styles.rightPane}>
        <View style={styles.placeholder}>
            <Text>{translations.JsonPrivateChatScreen.JsonSelectPrivateChat}</Text>
          </View>
      </View>
    </View>
  );
};

const ResponsiveMessages = () => {
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;

  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator>
        {isMobile ? (
          <>
            <Stack.Screen name="MessageList" component={InboxScreen} options={{headerShown: false}} />
            <Stack.Screen
              name="MessageDetail"
              component={PrivateMessageScreen}
            />
          </>
        ) : (
          <Stack.Screen name="SplitView" component={MessagesSplitView} options={{headerShown: false}} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default ResponsiveMessages;
