import IUser from "../User/IUser";
import {ISOString} from "./DateTypes";


export default interface IMessage {
    _id: string;
    content: string;
    sender: {
        _id: string,
        userName?: string;
        profileImage?: string;
        sexe?: string;
        age?: number;
        // [key: string]: any     //GB, take all additionnal properties (that you can have using the method 'populate' with mangodb for example)
    };
    timestamp: ISOString;
    seenBy: IUser['_id'][];
}
