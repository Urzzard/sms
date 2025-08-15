'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';


export default function ProtectedLayout({ children} : {children: React.ReactNode}){
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if(!isLoading && !isAuthenticated){
            router.replace('/login');
        }
    }, [isAuthenticated, isLoading, router]);

    if(isLoading){
        return(
            <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
                <CircularProgress/>
            </Box>
        )
    }

    if(isAuthenticated){
        return<>{children}</>
    }

    return null;
}