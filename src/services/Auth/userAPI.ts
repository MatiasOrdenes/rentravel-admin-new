import api from "@/utils/axios"

type UserData = {
    user : User
}

export const fetchUserData = async () => {
    try {
        const response = await api.get<UserData>("/admin/me")
        return response.data
    } catch (err) {
        return Promise.reject(err);
    }
}

export const loginAPI = async (credentials : UserCredentials) => {
    try {
        const response = await api.post<LoginResponse>("/admin/login", credentials)
        return response.data;
    } catch (err) {
        return Promise.reject(err);
    }
}

export const registerAPI = async (data : RegisterUser) => {
    try {
        const response = await api.post<User>("/admin/register", data)
        return response.data;
    } catch (err) {
        return Promise.reject(err);
    }
}


class CommonResponse {
}

export const logoutAPI = async (refreshToken :string) => {
    try {
        const response = await api.post<CommonResponse>("/admin/logout", {refreshToken})
        return response.data;
    } catch (err) {
        return Promise.reject(err);
    }
}

export const forgotPasswordAPI = async (email : string) => {
    try {
        const response = await api.post<CommonResponse>("/forgot-password", {
            email : email
        })

        return response.data;
    } catch (err) {
        return Promise.reject(err);
    }
}

export const resetPasswordAPI = async (data : ResetPasswordData) => {
    try {
        const response = await api.post<CommonResponse>("/reset-password", data);
        return response.data;
    } catch (err) {
        return Promise.reject(err);
    }
}

export const verifyResetTokenAPI = async (token: string) => {
    try {
        const response = await api.get(`/reminder/verify?token=${token}`);
        return response.data;
    } catch (err) {
        return Promise.reject(err);
    }
}
