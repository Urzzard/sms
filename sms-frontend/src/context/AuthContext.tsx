'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    userId: string | null;
    login: (token: string, userId: number) => void;
    logout: () => void;
}

/* interface JwtPayload {
    sub: string;
} */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}){
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        try {
            const token = localStorage.getItem('jwt_token');
            const storedUserId = localStorage.getItem('user_id');
            if(token && storedUserId){
                setIsAuthenticated(true);
                setUserId(storedUserId);
            }
            
        } catch (error){
            console.error("No se pudo acceder a localStorage", error)
        } finally {
            setIsLoading(false);
        }
        
    }, []);

    const login = (token: string, userId: number) => {

        const userIdStr = userId.toString();

        localStorage.setItem('jwt_token', token);
        localStorage.setItem('user_id', userIdStr);

        setUserId(userIdStr);
        setIsAuthenticated(true);
        
    };

    const logout = () => {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_id');
        setIsAuthenticated(false);
        setUserId(null);
    };

    return(
        <AuthContext.Provider value={{isAuthenticated, isLoading, userId, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(){
    const context = useContext(AuthContext);
    if(context === undefined){
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }
    return context;
}