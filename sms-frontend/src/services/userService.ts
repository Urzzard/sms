const API_BASE_URL = 'http://144.91.91.189:7060/api'

const getToken = () => {
    if(typeof window !== "undefined"){
        return localStorage.getItem('jwt_token')
    }
    return null;
}

interface UserFromApi {
  id: number;
  name: string;
  lastName: string;
  email: string;
  apiKey?: string;
}

interface ApiKeyFromApi {
    apiKey: string;
}

interface ApiResponse<T> {
  data: T;
  status: string;
  message: string;
}

export const userService = {
    getMe: async (id: string): Promise<UserFromApi> =>  {
        const token = getToken();
        if(!token) throw new Error("No estás autenticado.");

        const response = await fetch(`${API_BASE_URL}/v1/users/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });

        const result: ApiResponse<UserFromApi> = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "No se pudo obtener la información del usuario.");
        }
        return result.data;
    },

    generateApiKey: async (): Promise<ApiKeyFromApi> => {
        const token = getToken();
        if(!token) throw new Error("No estás autenticado.");

        const response = await fetch(`${API_BASE_URL}/v1/apikeys/generateFree`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const result: ApiResponse<ApiKeyFromApi> = await response.json();

        if(!response.ok){
            throw new Error("No se puede generar la API Key");
        }

        return result.data;
    }
}