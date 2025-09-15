import IUser from "./IUser";

export default interface IUserBasics extends Pick<IUser, 'userName' | 'lastName' | 'firstName' | 'status' | 'profileImage' | 'sexe'> {
    _id: IUser['_id'];
    city?: IUser['city'];
    location?: IUser['location'];
    locationType?: IUser['locationType'];
    dateOfBirth?: IUser['dateOfBirth'];
    role: IUser['role'];
}
