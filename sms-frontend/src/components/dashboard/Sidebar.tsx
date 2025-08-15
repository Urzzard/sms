'use client';

import React from 'react';
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText, ListSubheader, Divider } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface MenuItem {
    type: 'link' | 'subheader';
    text: string;
    path?: string;
    icon?: React.ReactElement;
}

interface SidebarProps {
    menuItems: MenuItem[];
}

const Sidebar = ({ menuItems }: SidebarProps) => {
    const pathname = usePathname();

    return(
        <List component="nav" sx={{padding:'0px'}}>
            {menuItems.map((item, index) => {
                if (item.type === 'subheader'){
                    return(
                        <ListSubheader key={index} component="div" sx={{
                            backgroundColor: 'inherit',
                            color: 'white',
                            textTransform: 'uppercase',
                            fontWeight: 'bold',
                            lineHeight: '30px',
                            fontSize: '12px',
                        }}>
                            {item.text}
                        </ListSubheader>
                    );
                }

                if(item.type === 'link' && item.path){
                    return(
                        <ListItem key={index} disablePadding>
                            <ListItemButton component={Link} href={item.path} selected={pathname === item.path} sx={{
                                ml:2,
                                mr:2,
                                borderRadius: '4px',
                                padding: '3px 5px',
                                '&.Mui-selected': {
                                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                                    '&:hover': {
                                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                                    },
                                },
                                '&:hover': {
                                    backgroundColor: 'primary.main',
                                },
                            }}>
                                {item.icon && (
                                    <ListItemIcon sx={{ color: 'white', minWidth:'auto', mr:1}}>
                                        {React.cloneElement(item.icon, /* {sx: {fontSize: '1.20rem'}} */)}
                                    </ListItemIcon>
                                )}
                                <ListItemText primary={item.text} sx={{ color:'white' }} primaryTypographyProps={{
                                    fontSize: '0.79rem',
                                    fontWeight: 'regular',
                                }}/>
                            </ListItemButton>
                        </ListItem>
                    );
                }

                
            })}
        </List>
    );
};

export default Sidebar;