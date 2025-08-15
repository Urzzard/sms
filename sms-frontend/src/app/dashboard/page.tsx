import { Typography, Paper, Grid } from "@mui/material";

export default function DashboardHomePage() {
    return(
        <Paper sx={{ p:3 }}>
            <Typography variant="h4" gutterBottom>
                ¡Bienvenido a tu Dashboard!
            </Typography>
            <Typography variant="body1">
                Desde aquí podrás gestionar tus envíos de SMS, ver reportes y configurar tu cuenta.
                Selecciona una opción del menú lateral para comenzar.
            </Typography>
            <Grid container spacing={3} sx={{mt:2}}>
                <Grid sx={{xs:12, md:4}}>
                    <Paper sx={{p:2, textAlign: 'center'}}>
                        <Typography variant="h6">Envíos Hoy</Typography>
                        <Typography variant="h3">1,234</Typography> 
                    </Paper>
                </Grid>
                <Grid sx={{xs:12, md:4}}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h6">Tasa de Entrega</Typography>
                        <Typography variant="h3">98.5%</Typography>
                    </Paper>
                </Grid>
                <Grid sx={{xs:12, md:4}}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h6">Créditos Restantes</Typography>
                        <Typography variant="h3">5,678</Typography>
                    </Paper>
                </Grid>
            </Grid>
        </Paper>
    )
}