import { useState, useCallback } from 'react';
import { useCreateLink } from './useLinks';
import { useToast } from '@/context/ToastContext';

interface FormState {
	concept: string;
	amount: string;
}

export interface FormErrors {
	concept?: string;
	amount?: string;
}

const EMPTY_FORM: FormState = { concept: '', amount: '' };
const EMPTY_ERRORS: FormErrors = {};

export function useCreateLinkForm(onClose: () => void) {
	const { mutate, isPending } = useCreateLink();
	const { showToast } = useToast();

	const [form, setForm] = useState<FormState>(EMPTY_FORM);
	const [errors, setErrors] = useState<FormErrors>(EMPTY_ERRORS);

	const validate = useCallback((current: FormState): FormErrors => {
		const next: FormErrors = {};
		if (!current.concept.trim()) {
			next.concept = 'El concepto es requerido';
		}
		const parsed = parseFloat(current.amount);
		if (!current.amount || isNaN(parsed) || parsed <= 0) {
			next.amount = 'Ingresa un monto válido mayor a cero';
		}
		return next;
	}, []);

	const handleConceptChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setForm((prev) => ({ ...prev, concept: e.target.value }));
		setErrors(({ concept: _c, ...rest }) => rest);
	}, []);

	const handleAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setForm((prev) => ({ ...prev, amount: e.target.value }));
		setErrors(({ amount: _a, ...rest }) => rest);
	}, []);

	const reset = useCallback(() => {
		setForm(EMPTY_FORM);
		setErrors(EMPTY_ERRORS);
	}, []);

	const handleClose = useCallback(() => {
		if (isPending) return;
		reset();
		onClose();
	}, [isPending, reset, onClose]);

	const handleSubmit = useCallback(
		(e: React.FormEvent) => {
			e.preventDefault();
			const validationErrors = validate(form);
			if (Object.keys(validationErrors).length > 0) {
				setErrors(validationErrors);
				return;
			}
			const amountInCents = Math.round(parseFloat(form.amount) * 100);
			mutate(
				{ concept: form.concept.trim(), amount: amountInCents },
				{
					onSuccess: () => {
						showToast('Liga de pago creada exitosamente');
						reset();
						onClose();
					},
					onError: () => {
						showToast('No se pudo crear la liga. Intenta de nuevo.', 'error');
					},
				}
			);
		},
		[validate, form, mutate, reset, onClose, showToast]
	);

	return {
		form,
		errors,
		isPending,
		handleConceptChange,
		handleAmountChange,
		handleClose,
		handleSubmit,
	};
}
