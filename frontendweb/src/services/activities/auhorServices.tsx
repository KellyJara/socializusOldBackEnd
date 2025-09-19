import { User } from "../../../../frontendmobile/src/redux/Features/Users/userTypes";
import Axios from "../Axios/AxiosService";

const getAuthorByFilter = (Aid: string, users: User[]) => {
    return users.find((user) => user._id === Aid.toString());
}; // Returns the author of the activity as an object

const getAuthor = async (Aid: string) => {
    try {
        const response = await Axios.get("/users/" + Aid);
        return response.data;
    } catch (error) {
        try {
            // const response = await Axios.get("/users/66928dd94d84ce1f98b910bb");
            // return response.data;
            console.log('Aid',Aid);
            console.log('error',error);
        } catch (error) {
            console.error(error);
            return null;
        }
    }
};

const getAuthorStatus = async (Aid: string, setStatus?: React.Dispatch<React.SetStateAction<string | undefined>>) => {
    try {
        const response = await Axios.get(`/users/${Aid}/status`);
        if (setStatus) {
            setStatus(response.data.status);
        }
        return response.data.status;
    } catch (error) {
        console.error(error);
        return null;
    }
};

const isAuthor = (authorId: string, userId: string) => authorId === userId;

export const authorServices = {
    getAuthor,
    getAuthorByFilter,
    getAuthorStatus,
    isAuthor
};
