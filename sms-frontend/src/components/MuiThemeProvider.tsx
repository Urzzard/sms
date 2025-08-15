'use client';

import { ThemeProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";
import theme from "@/app/theme";
import { SnackbarProvider } from "notistack";
import React from "react";

export default function MuiThemeProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return(
        <ThemeProvider theme={theme}>
            <SnackbarProvider maxSnack={3} anchorOrigin={{
                vertical: 'top',
                horizontal: 'center',
            }} autoHideDuration={1500}>
                <CssBaseline/>
                {children}
            </SnackbarProvider>
        </ThemeProvider>
    )
}