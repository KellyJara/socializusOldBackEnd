import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import {hostname} from "../../../hostName/hostName";
import IUserBasics from "../../types/User/IUserBasics";

export default async function fetchUserBasics(otherUserId: string): Promise<IUserBasics> {
    const userToken = await AsyncStorage.getItem('userToken');

    const response = await axios.get(`${hostname}/users/${otherUserId}/basics`, {
        headers: {Authorization: `Bearer ${userToken}`},
    });

    return response.data
};
