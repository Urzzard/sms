'use client';

import { Box, Button, Typography, AppBar, Toolbar } from '@mui/material';
import ProtectedLayout from './ProtectedLayout';
import Sidebar, {type MenuItem} from '@/components/dashboard/Sidebar';
import AppBreadcrumbs from '@/components/dashboard/AppBreadcrumbs';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

import SendIcon from '@mui/icons-material/Send';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SettingsIcon from '@mui/icons-material/Settings';
import { Api } from '@mui/icons-material';

const menuItems: MenuItem[] = [
    { type: 'subheader', text: 'Principal'},
    { type: 'link', text: 'Envíos Masivos', path: '/dashboard/envios', icon: <SendIcon/>},
    { type: 'link', text: 'Reportes', path: '/dashboard/reportes', icon: <AssessmentIcon/>},
    { type: 'link', text: 'Generar Api Key', path: '/dashboard/generar-api', icon: <Api/>},
    { type: 'subheader', text: 'Sistema'},
    { type: 'link', text: 'Configuracion', path: '/dashboard/configuracion', icon: <SettingsIcon/>},
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    const { logout } = useAuth();
    const router = useRouter();
    
    const handleLogout = () => {
        logout();
        router.push('/');
    };

    return(
        <ProtectedLayout>
            <Box sx={{display: 'flex'}}>
                <Box component="nav" sx={{ width: '240px', flexShrink:0, backgroundColor: '#1E293B', height: '100vh'}}>
                    <Toolbar>
                        <Typography variant='h6' sx={{color: 'white'}}>
                            SMS APP
                        </Typography>
                    </Toolbar>
                    <Sidebar menuItems={menuItems}/>
                </Box>

                <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: '#F3F4F6'}}>
                    <AppBar position='static' sx={{ background: 'white', color: 'black', boxShadow: 1, mb: 2}}>
                        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between'}}>
                            <AppBreadcrumbs/>
                            <Button variant='outlined' color='error' onClick={handleLogout}>
                                Cerrar Sesión
                            </Button>
                        </Toolbar>
                    </AppBar>
                    {children}
                </Box>
            </Box>
        </ProtectedLayout>
    )
}