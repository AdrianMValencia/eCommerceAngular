export enum UserType {
    ADMIN = 1,
    USER = 2
}

export interface User {
    userId: number;
    username: string;
    password: string;
    firstname: string | null;
    lastname: string | null;
    email: string;
    address: string | null;
    cellphone: string | null;
    userType: UserType;
    createDate: string;
    updateDate: string;
}

export interface CreateUserRequest {
    username: string;
    password: string;
    firstname: string;
    lastname: string;
    email: string;
    address?: string;
    cellphone?: string;
    userType: UserType;
}
