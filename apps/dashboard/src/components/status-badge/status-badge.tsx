import type { LinkStatus } from '@/types/paymentLink';

interface Props {
	status: LinkStatus;
}

export default function StatusBadge({ status }: Props) {
	const isPaid = status === 'paid';
	return (
		<span
			className={`inline-flex items-center px-3 py-1 rounded-pill text-sm font-medium ${
				isPaid ? 'bg-rui-teal/10 text-rui-teal' : 'bg-rui-warning/10 text-rui-slate'
			}`}
		>
			{isPaid ? 'Pagado' : 'Pendiente'}
		</span>
	);
}
