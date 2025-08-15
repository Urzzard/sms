'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, TextField, Typography, Container, Box, Alert, Grid, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import { authService } from "@/services/authService";
import { useSnackbar } from "notistack";

export default function RegisterPage() {

    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [lastName, setLastName] = useState('');
    const { enqueueSnackbar} = useSnackbar();

    const handleSubmit = async (event: React.FormEvent) => {
      event.preventDefault();

      try {
        await authService.register({ name, lastName, email, password});

        enqueueSnackbar('¡Registro de usuario exitoso!', { variant: 'success'});
        setTimeout(() => {
          router.push('/login');
        }, 3000);
        

      } catch (err: any) {
        console.error(err);
        enqueueSnackbar(err.message || 'Ocurrió un erro', { variant: 'error'})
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
                    Registrar Usuario
                </Typography>
                <Box component="form" onSubmit={handleSubmit} noValidate sx={{mt:1}}>
                    <TextField margin="normal" required fullWidth name="name" label="Nombres" type="name" id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                    <TextField margin="normal" required fullWidth name="lastName" label="Apellidos" type="lastName" id="lastName" autoComplete="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    <TextField margin="normal" required fullWidth id="email" label="Correo Electronico" name="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)}/>
                    <TextField margin="normal" required fullWidth name="password" label="Contraseña" type="password" id="password" autoComplete="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    
                    
                    <Button type="submit" fullWidth variant="contained" sx={{mt:3, mb: 2}}>
                        Registrarse
                    </Button>
                    <Grid container justifyContent="flex-end">
                      <Grid>
                        <MuiLink component={Link} href="/login" variant="body2">
                          ¿Ya tienes una cuenta? Inicia sesión
                        </MuiLink>
                      </Grid>
                    </Grid>
                </Box>
            </Box>
        </Container>
    );
}