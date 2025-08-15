'use client';

import { useState, useEffect } from 'react';
import { Button, Typography, Box, Paper, Alert, CircularProgress, Chip, IconButton } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useSnackbar } from 'notistack';
import { userService } from '@/services/userService';
import { useAuth } from '@/context/AuthContext';

interface User {
    id: number;
    name: string;
    lastName: string;
    email: string;
    apiKey: string | null;
}

export default function ApiGeneratePage() {

    const {userId} = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [newApiKey, setNewApiKey] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const { enqueueSnackbar } = useSnackbar();

    useEffect(() => {
        const fetchUser = async () => {

            if(userId){
                try{
                    const userDataFromApi = await userService.getMe(userId);
                    setUser(userDataFromApi);
                    console.log(userDataFromApi)
                } catch (error: any) {
                    enqueueSnackbar(error.message, { variant: 'error' });
                } finally {
                    setIsLoading(false);
                }
            } else{
                setIsLoading(false);
            }
            
        };
        fetchUser();
    }, [userId, enqueueSnackbar]);

    const handleGenerateApiKey = async () => {
        setIsGenerating(true);
        try{
            const data = await userService.generateApiKey();
            setNewApiKey(data.apiKey);
            enqueueSnackbar('¡Nueva API Key generada con éxito!', {variant: 'success'});
        } catch (error: any){
            enqueueSnackbar(error.message, {variant:'error'});
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        enqueueSnackbar('Copiando al portapapeles', {variant: 'info'});
    };

    if(isLoading){
        return <CircularProgress/>;
    }


    return(
        <Paper sx={{ p:4, maxWidth: '700px', margin: 'auto'}}>
            <Typography variant='h4' gutterBottom>
                Gestión de APi Key
            </Typography>
            {user ? (
                <Box>
                    <Typography variant='h6'>Usuario:</Typography>
                    <Chip label={`${user.name} ${user.lastName} (${user.email})`} sx={{mb:3}}/>
                    <Typography variant='body1' sx={{ mb:1}}>
                        Tu API Key actual es:
                    </Typography>
                    <Box sx={{ p: 2, backgroundColor: '#f5f5f5', borderRadius: 1, fontFamily: 'monospace', mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {newApiKey || user.apiKey || 'No tienes una API Key generada'}
                        {(newApiKey || user.apiKey) &&
                            <IconButton size='small' onClick={() => handleCopyToClipboard(newApiKey || user.apiKey!)}>
                                <ContentCopyIcon fontSize='small'/>
                            </IconButton>
                        }
                    </Box>
                    <Alert severity='warning' sx={{mb:3}}>
                        Generar una nueva API Key invalidará la anterior. Asegúrate de actualizar tus aplicaciones.
                    </Alert>
                    <Button variant='contained' onClick={handleGenerateApiKey} disabled={isGenerating}>
                        {isGenerating ? <CircularProgress size={24}/> : 'Generar Nueva API Key'}
                    </Button>
                </Box>
            ): (
                <Alert severity='error'>No se pudo cargar la informacion del usuario.</Alert>
            )}
        </Paper>
    )
}