import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import CloseIcon from '@mui/icons-material/Close';
import { useCreateLinkForm } from '@/hooks/useCreateLinkForm';

interface Props {
	open: boolean;
	onClose: () => void;
}

export default function CreateLinkModal({ open, onClose }: Props) {
	const {
		form,
		errors,
		isPending,
		handleConceptChange,
		handleAmountChange,
		handleClose,
		handleSubmit,
	} = useCreateLinkForm(onClose);

	return (
		<Dialog
			open={open}
			onClose={handleClose}
			maxWidth="sm"
			fullWidth
			slotProps={{ paper: { sx: { borderRadius: '20px' } } }}
		>
			<DialogTitle
				sx={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					pb: 0,
					fontFamily: '"Urbanist", sans-serif',
					fontWeight: 500,
					fontSize: '1.25rem',
					color: '#191c1f',
				}}
			>
				Nueva liga de pago
				<IconButton onClick={handleClose} disabled={isPending} size="small" aria-label="Cerrar">
					<CloseIcon sx={{ fontSize: '1.25rem' }} />
				</IconButton>
			</DialogTitle>

			<form onSubmit={handleSubmit} noValidate>
				<DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 3 }}>
					<TextField
						label="Concepto"
						placeholder="Ej. Consultoría mensual"
						value={form.concept}
						onChange={handleConceptChange}
						error={Boolean(errors.concept)}
						helperText={errors.concept ?? ' '}
						disabled={isPending}
						fullWidth
						autoFocus
						slotProps={{ htmlInput: { maxLength: 100 } }}
					/>
					<TextField
						label="Monto (MXN)"
						placeholder="500.00"
						value={form.amount}
						onChange={handleAmountChange}
						error={Boolean(errors.amount)}
						helperText={errors.amount ?? ' '}
						disabled={isPending}
						fullWidth
						type="number"
						slotProps={{
							htmlInput: { min: 0.01, step: 0.01 },
							input: {
								startAdornment: (
									<InputAdornment position="start" sx={{ color: '#505a63' }}>
										$
									</InputAdornment>
								),
							},
						}}
					/>
				</DialogContent>

				<DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
					<Button
						variant="outlined"
						onClick={handleClose}
						disabled={isPending}
						sx={{ fontSize: '1rem', padding: '10px 20px', whiteSpace: 'nowrap' }}
					>
						Cancelar
					</Button>
					<Button
						type="submit"
						variant="contained"
						color="primary"
						disabled={isPending}
						sx={{ fontSize: '1rem', padding: '10px 20px', whiteSpace: 'nowrap' }}
					>
						{isPending ? 'Creando…' : 'Crear liga'}
					</Button>
				</DialogActions>
			</form>
		</Dialog>
	);
}
