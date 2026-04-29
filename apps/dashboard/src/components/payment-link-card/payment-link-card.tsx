import { memo } from 'react';
import type { PaymentLink } from '@/types/paymentLink';
import StatusBadge from '@/components/status-badge';
import CopyUrlButton from '@/components/copy-url-button';
import { formatAmount, getPayUrl } from '@/lib/format';

interface Props {
	link: PaymentLink;
}

const PaymentLinkCard = memo(function PaymentLinkCard({ link }: Props) {
	const payUrl = getPayUrl(link.id);

	return (
		<div
			className="flex flex-col gap-3 p-5"
			style={{
				backgroundColor: '#ffffff',
				border: '1px solid #c9c9cd',
				borderRadius: '20px',
			}}
		>
			<div className="flex items-start justify-between gap-3">
				<h3
					className="font-display font-medium line-clamp-2 flex-1"
					style={{ fontSize: '1.25rem', lineHeight: 1.4, color: '#191c1f' }}
				>
					{link.concept}
				</h3>
				<StatusBadge status={link.status} />
			</div>

			<p
				className="font-display font-medium"
				style={{ fontSize: '1.5rem', lineHeight: 1.33, color: '#191c1f' }}
			>
				{formatAmount(link.amount, link.currency)}
			</p>

			<div className="flex items-center gap-1 min-w-0">
				<a
					href={payUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="truncate flex-1 hover:underline"
					style={{ fontSize: '0.875rem', color: '#376cd5' }}
				>
					{payUrl}
				</a>
				<CopyUrlButton url={payUrl} />
			</div>
		</div>
	);
});

export default PaymentLinkCard;
