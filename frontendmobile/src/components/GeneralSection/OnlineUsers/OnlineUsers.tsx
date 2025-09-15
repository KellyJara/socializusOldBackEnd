import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface OnlineUsersResponse {
  onlineUsers: number;
}

const OnlineUsers: React.FC = () => {
  const [onlineUsers, setOnlineUsers] = useState<number>(0);

  useEffect(() => {
    const fetchOnlineUsers = async () => {
      try {
        const response = await fetch('YOUR_BACKEND_API_ENDPOINT');
        if (!response.ok) {
          throw new Error('Failed to fetch online users');
        }
        const data: OnlineUsersResponse = await response.json();
        setOnlineUsers(data.onlineUsers);
      } catch (error) {
        console.error('Error fetching online users:', error);
      }
    };

    fetchOnlineUsers();
    const intervalId = setInterval(fetchOnlineUsers, 30000);

    return () => clearInterval(intervalId);
  }, []);

  return (
      <View style={styles.container}>
        <Text style={styles.text}>Nombre d&apos;utilisateurs en ligne: {onlineUsers}</Text>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OnlineUsers;
