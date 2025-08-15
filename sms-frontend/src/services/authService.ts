import { register } from "module";

const API_BASE_URL = 'http://144.91.91.189:7060/api'

interface LoginData {
    email: string;
    password: string;
}

interface LoginResponse {
    token: string
    role_user: string;
    user_id: number;
}

interface RegisterData {
    name: string;
    lastName: string;
    email: string;
    password: string;
}

interface User{
    id: string;
    name: string;
    lastName: string;
    email: string;
}

export const authService = {
    login: async (credentials: LoginData): Promise<LoginResponse> => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        const data = await response.json();

        if (!response.ok){
            const errorMessage = (data as any).message || 'Error en el inicio de sesión';
            throw new Error(errorMessage)
        }
        
        return data;
    },

    register: async (userData: RegisterData): Promise<User> => {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });
        const data = await response.json();

        if(!response.ok){
            const errorMessage = Array.isArray(data.message) ? data.message.join(', ') : data.message;
            throw new Error(errorMessage || 'Error en el registro');
        }

        return data;

    },
};