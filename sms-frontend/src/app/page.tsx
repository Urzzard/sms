import Image from "next/image";
import { Button, Typography, Box, Grid, Link as MuiLink, Divider } from "@mui/material";
import Link from "next/link";

export default function HomePage() {
  return (
    <Box sx={{
      display:'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
    }}>
      <Typography variant="h4" component="h1" gutterBottom>
        ¡Bienvenido a SMS!
      </Typography>
      <Grid container>
        <Grid sx={{mx:5}}>
            <MuiLink component={Link} href="/login" variant="body2">
                Iniciar Sesión
            </MuiLink>
        </Grid>
        <Divider/>
        <Grid sx={{mx:5}}>
            <MuiLink component={Link} href="/register" variant="body2">
                ¿No tienes una cuenta? Registrate
            </MuiLink>
        </Grid>
    </Grid>
    </Box>
  );
}
