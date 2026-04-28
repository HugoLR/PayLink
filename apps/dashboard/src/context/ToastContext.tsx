import { createContext, useCallback, useContext, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

type Severity = 'success' | 'error';

interface ToastState {
	open: boolean;
	message: string;
	severity: Severity;
	key: number;
}

interface ToastContextValue {
	showToast: (message: string, severity?: Severity) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const INITIAL: ToastState = { open: false, message: '', severity: 'success', key: 0 };

export function ToastProvider({ children }: { children: React.ReactNode }) {
	const [toast, setToast] = useState<ToastState>(INITIAL);

	const showToast = useCallback((message: string, severity: Severity = 'success') => {
		setToast((prev) => ({ open: true, message, severity, key: prev.key + 1 }));
	}, []);

	const handleClose = useCallback(() => {
		setToast((prev) => ({ ...prev, open: false }));
	}, []);

	return (
		<ToastContext.Provider value={{ showToast }}>
			{children}
			<Snackbar
				key={toast.key}
				open={toast.open}
				autoHideDuration={4000}
				onClose={handleClose}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
			>
				<Alert onClose={handleClose} severity={toast.severity} variant="filled">
					{toast.message}
				</Alert>
			</Snackbar>
		</ToastContext.Provider>
	);
}

export function useToast(): ToastContextValue {
	const ctx = useContext(ToastContext);
	if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
	return ctx;
}
