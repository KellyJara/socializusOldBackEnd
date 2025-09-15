import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

interface OnlineFriendsResponse {
    onlineFriends: number;
}

const OnlineFriends: React.FC = () => {
    const [onlineFriends, setOnlineFriends] = useState<number>(0);

    useEffect(() => {
        const fetchOnlineFriends = async () => {
            try {
                //TODO: Replace 'YOUR_BACKEND_API_ENDPOINT' avec le vrai endpoint
                const response = await fetch('YOUR_BACKEND_API_ENDPOINT');
                if (!response.ok) {
                    throw new Error('Failed to fetch online users');
                }
                const data: OnlineFriendsResponse = await response.json();
                setOnlineFriends(data.onlineFriends);
            } catch (error) {
                console.error('Error fetching online friends:', error);
            }
        };

        fetchOnlineFriends();
        const intervalId = setInterval(fetchOnlineFriends, 30000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Nombre d&apos;amis en ligne: {onlineFriends}</Text>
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

export default OnlineFriends;
