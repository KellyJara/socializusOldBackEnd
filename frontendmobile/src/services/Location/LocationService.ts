import Geolocation from '@react-native-community/geolocation';

type LocationResponse = { location: { latitude: number; longitude: number }, locationType: string; } | null | undefined

export const getCurrentLocation = async (type: string): Promise<null | LocationResponse> => {
    let location: LocationResponse = undefined;

    Geolocation.getCurrentPosition(
        async (position: {
            coords: {
                latitude: number;
                longitude: number;
            }
        }) => {
            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            if (type === 'approximate') {
                latitude = latitude + (Math.random() - 0.5) * 0.02;
                longitude = longitude + (Math.random() - 0.5) * 0.02;
            }
            location = { location: { latitude, longitude }, locationType: type };
        },
        (error: {
            code: number;
            message: string;
        }) => {
            console.error('Error getting location:', error);
            location = null;
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
    );

    console.log("start sleepping");
    await sleep(10000);
    console.log("end sleeping");
    return location;
};

const sleep = (delay: number) => new Promise((resolve) => setTimeout(resolve, delay));