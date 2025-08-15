'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, TextField, Typography, Container, Box, Alert, Grid, Link as MuiLink } from "@mui/material";
import { useAuth } from "@/context/AuthContext";
import { authService } from "@/services/authService";
import Link from 'next/link';
import { useSnackbar } from 'notistack';

export default function LoginPage() {

    const {login} = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { enqueueSnackbar } = useSnackbar();

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        try{
            const loginResponse = await authService.login({email, password});

            login(loginResponse.token, loginResponse.user_id);
            enqueueSnackbar('¡Inicio de sesión exitoso!', { variant: 'success' });
            router.push('/dashboard');
            
        } catch (err: any) {
            console.error(err);
            enqueueSnackbar(err.message || 'Ocurrió un error', { variant: 'error' });
        }
    };


    return(
        <Container component="main" maxWidth="xs">
            <Box sx={{
                marginTop: 8,
                display: 'flex',
                flexDirection: 'column',
                alignContent: 'center',
            }}>
                <Typography component="h1" variant="h5">
                    Iniciar Sesión
                </Typography>
                <Box component="form" onSubmit={handleSubmit} noValidate sx={{mt:1}}>
                    <TextField margin="normal" required fullWidth id="email" label="Correo Electronico" name="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)}/>
                    <TextField margin="normal" required fullWidth name="password" label="Contraseña" type="password" id="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    
                    <Button type="submit" fullWidth variant="contained" sx={{mt:3, mb: 2}}>
                        Ingresar
                    </Button>
                    <Grid container justifyContent="flex-end">
                        <Grid>
                            <MuiLink component={Link} href="/register" variant="body2">
                                ¿No tienes una cuenta? Registrate
                            </MuiLink>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Container>
    );
}