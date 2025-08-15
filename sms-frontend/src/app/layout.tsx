import type { Metadata } from "next";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import  MuiThemeProvider  from '@/components/MuiThemeProvider';
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: 'MASIVE SMS SENDER',
  description: 'Dashboard para envío masivo de SMS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AppRouterCacheProvider options={{key: 'mui'}}>
          <MuiThemeProvider>
            <AuthProvider>
              {children}
            </AuthProvider>
          </MuiThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
