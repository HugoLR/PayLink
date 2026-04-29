import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button';

export interface ButtonProps {
	variant?: 'primary' | 'secondary';
	disabled?: boolean;
	children: React.ReactNode;
	onClick?: () => void;
	type?: 'button' | 'submit' | 'reset';
	fullWidth?: boolean;
	startIcon?: MuiButtonProps['startIcon'];
}

export default function Button({
	variant = 'primary',
	disabled = false,
	children,
	onClick,
	type = 'button',
	fullWidth,
	startIcon,
}: ButtonProps) {
	return (
		<MuiButton
			variant="contained"
			color={variant === 'secondary' ? 'secondary' : 'primary'}
			disabled={disabled}
			type={type}
			onClick={onClick}
			fullWidth={fullWidth ?? false}
			startIcon={startIcon}
		>
			{children}
		</MuiButton>
	);
}
