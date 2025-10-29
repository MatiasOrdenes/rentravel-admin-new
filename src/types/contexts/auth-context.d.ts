interface AuthContextProps {
    isAuthenticated: boolean;
    user : User | null;
    accessToken: string | null;
    refreshToken: string | null;
    loading : boolean;
    login: (credentials : UserCredentials) => Promise<void>;
    logout: () => void;
}

type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    loading: boolean;
}

type User = {
    id : number;
    name : string;
    email : string;
    permissions? : Permissions;
    type? : UserType;
}

type Permissions = string[];

type UserCredentials = {
    email : string;
    password : string;
    rememberMe?: boolean;
}
type UserType = "associate" | "client" | "admin" | null ;

type RegisterUser = {
    firstName : string;
    lastName : string;
    password: string;
    email : string;
    type : UserType;
}

type LoginResponse = {
    accessToken : string,
    refreshToken: string,
    user: User
}

type ResetPasswordData = {
    email : string;
    password: string;
    token : string;
}
