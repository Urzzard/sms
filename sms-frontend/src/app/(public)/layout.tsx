'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isAuthenticated, isLoading} = useAuth();
    const router = useRouter();

    useEffect(() => {
        if(!isLoading && isAuthenticated){
            router.replace('/dashboard');
        }
    }, [isAuthenticated, isLoading, router]);

    if(isLoading){
        return(
            <Box sx={{ display: 'flex', justifyContent:'center', alignItems:'center', height:'100vh'}}>
                <CircularProgress/>
            </Box>
        );
    }

    if(!isAuthenticated){
        return <>{children}</>
    }

    return null;
}