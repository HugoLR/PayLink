import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { queryClient } from '@/lib/queryClient';
import { theme } from '@/lib/muiTheme';
import { ToastProvider } from '@/context/ToastContext';
import App from './App';
import './index.css';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('#root not found');

createRoot(rootEl).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				<ToastProvider>
					<App />
				</ToastProvider>
			</ThemeProvider>
		</QueryClientProvider>
	</StrictMode>
);
