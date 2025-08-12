import axios from "axios"
import { signIn, signOut } from 'next-auth/react';

const authApi = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}`,
    maxContentLength: 5000000
})
export const authUrlEndpoint = "/auth"
export const passwordEndpoint = "/auth/password/set"

export const verifyCredentials = async ({ username, password }: { username: string; password: string }) => {
    try {
        const response = await authApi.post(`${authUrlEndpoint}`, {
            username,
            password,
        }, {
            headers: { 'App-Key': "S56SRMWNKX0KPLBM" }
        });
        return response.data;
    } catch (error: any) {
        throw error
    }
};

export const handleSignIn = async (data: { username: any; password: any; }) => {
    try {
        const response = await signIn("credentials", {
            username: data.username,
            password: data.password,
            redirect: false,
            callbackUrl: "/dashboard",
        });
        if (response?.error) {
            console.log("SignIn error:", response.error);
            throw new Error(response.error);
        }

        return response;
    } catch (error: any) {
        console.log("SignIn catch error:", error);
        throw error;
    }
};

export const setPassword = async ({ password, token } : { password: string; token: string }) => {
    try {
        const response = await authApi.post(`/auth/password/set`, { newPassword: password, token }, {
            headers: {
                'App-Key': "S56SRMWNKX0KPLBM"
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        return { message: 'An error occurred' };
    }
}

export const resetPassword = async ({ password, token, email }: { password: string; token: string; email: string }) => {
    try {
        const response = await authApi.post(`/auth/password/reset`, { newPassword: password, token, email }, {
            headers: {
                'App-Key': "S56SRMWNKX0KPLBM"
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        return { message: 'An error occurred' };
    }
}

export const forgotPassword = async ({ email, accessToken } : { email: string; accessToken: string }) => {
    try {
        const response = await authApi.post(`/auth/password/forgot`, { email }, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'App-Key': "S56SRMWNKX0KPLBM"
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        return { message: 'An error occurred' };
    }
}

export const handleSignOut = () => {
    signOut({callbackUrl: "/login"})
}