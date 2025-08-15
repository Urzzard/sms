'use client';

import { Breadcrumbs, Link as MuiLink, Typography, Box } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import HomeIcon from '@mui/icons-material/Home';

const breadcrumbNameMap: { [key: string]: string } = {
    '/dashboard': 'Dashboard',
    '/dashboard/envios': 'Envíos Masivos',
    '/dashboard/reportes': 'Reportes',
    '/dashboard/configuracion': 'Configuración',
}

const AppBreadcrumbs = () => {
    const pathname = usePathname();
    const pathnames = pathname.split('/').filter((x) => x);

    return(
        <Breadcrumbs aria-label='breadcrumb' sx={{color: 'text.primary'}}>
            <MuiLink component={Link} underline='hover' color='inherit' href="/dashboard" sx={{ display: 'flex', alignItems: 'center', color: 'turquoise', fontWeight:'bold' }}>
                <HomeIcon sx={{mr:2}} fontSize='inherit'/>
                Inicio
            </MuiLink>
            {pathnames.slice(1).map((value, index) => {
                const last = index === pathnames.slice(1).length -1;
                const to = `/${pathnames.slice(0, index + 2).join('/')}`;
                const name = breadcrumbNameMap[to] || value.charAt(0).toUpperCase() + value.slice(1);

                return last ? (
                    <Typography color="text.primary" key={to} sx={{ color: 'gray'}}>
                        {name}
                    </Typography>
                ) : (
                    <MuiLink component={Link} underline="hover" color="inherit" href={to} key={to}>
                        {name}
                    </MuiLink>
                )
            })}
        </Breadcrumbs>
    )
}

export default AppBreadcrumbs;