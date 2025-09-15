import AsyncStorage from '@react-native-async-storage/async-storage';

export const setGeoLocalistaionCoords = async (location: { latitude: number, longitude: number }) => {
    await AsyncStorage.setItem('GeoCoords', JSON.stringify(location));
}

export const getMyGeoCoords = async () => {
    const myGeoCoords = await AsyncStorage.getItem('GeoCoords');
    if (myGeoCoords === null || myGeoCoords === undefined || myGeoCoords === '') {
        return { latitude: '', longitude: '' }
    } else {
        return JSON.parse(myGeoCoords);
    }
}