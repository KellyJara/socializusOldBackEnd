import IUser from "./IUser";

export default interface IUserBasics extends Pick<IUser, 'userName' | 'lastName' | 'firstName' | 'status' | 'profileImage' | 'sexe'> {
}

