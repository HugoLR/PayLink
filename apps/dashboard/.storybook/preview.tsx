import type { Preview, Decorator } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '../src/lib/muiTheme';
import { ToastProvider } from '../src/context/ToastContext';
import '../src/index.css';

const withProviders: Decorator = (Story) => {
	const client = new QueryClient({
		defaultOptions: {
			queries: { retry: false, staleTime: Infinity },
			mutations: { retry: false },
		},
	});
	return (
		<QueryClientProvider client={client}>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				<ToastProvider>
					<Story />
				</ToastProvider>
			</ThemeProvider>
		</QueryClientProvider>
	);
};

const preview: Preview = {
	decorators: [withProviders],
	parameters: {
		controls: {
			matchers: { color: /(background|color)$/i, date: /Date$/ },
		},
		layout: 'centered',
	},
};

export default preview;
