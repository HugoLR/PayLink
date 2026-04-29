import { memo } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import type { PaymentLink } from '@/types/paymentLink';
import StatusBadge from '@/components/status-badge';
import CopyUrlButton from '@/components/copy-url-button';
import { formatAmount, formatDate, getPayUrl } from '@/lib/format';

const headerSx = {
	color: '#505a63',
	fontWeight: 600,
	fontSize: '0.875rem',
	borderBottom: '1px solid #c9c9cd',
	paddingY: '12px',
};

const cellSx = {
	color: '#191c1f',
	fontSize: '0.9375rem',
	borderBottom: '1px solid #c9c9cd',
	paddingY: '16px',
};

interface RowProps {
	link: PaymentLink;
}

const LinkRow = memo(function LinkRow({ link }: RowProps) {
	const payUrl = getPayUrl(link.id);

	return (
		<TableRow
			sx={{
				'&:hover': { backgroundColor: '#f4f4f4' },
				'&:last-child td': { borderBottom: 0 },
				transition: 'background-color 150ms',
			}}
		>
			<TableCell sx={cellSx}>
				<span className="font-medium">{link.concept}</span>
			</TableCell>
			<TableCell sx={cellSx}>
				<span className="font-display font-medium" style={{ fontSize: '1rem' }}>
					{formatAmount(link.amount, link.currency)}
				</span>
			</TableCell>
			<TableCell sx={cellSx}>
				<StatusBadge status={link.status} />
			</TableCell>
			<TableCell sx={{ ...cellSx, color: '#505a63', fontSize: '0.875rem' }}>
				{formatDate(link.createdAt)}
			</TableCell>
			<TableCell sx={cellSx} align="right">
				<div className="flex items-center justify-end gap-1">
					<a
						href={payUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="hover:underline truncate"
						style={{
							color: '#376cd5',
							fontSize: '0.875rem',
							maxWidth: '220px',
							display: 'inline-block',
							overflow: 'hidden',
							textOverflow: 'ellipsis',
							whiteSpace: 'nowrap',
							verticalAlign: 'middle',
						}}
					>
						{payUrl}
					</a>
					<CopyUrlButton url={payUrl} />
				</div>
			</TableCell>
		</TableRow>
	);
});

interface Props {
	links: PaymentLink[];
}

const LinksTable = memo(function LinksTable({ links }: Props) {
	return (
		<TableContainer
			sx={{
				border: '1px solid #c9c9cd',
				borderRadius: '20px',
				overflow: 'hidden',
			}}
		>
			<Table>
				<TableHead sx={{ backgroundColor: '#f4f4f4' }}>
					<TableRow>
						<TableCell sx={headerSx}>Concepto</TableCell>
						<TableCell sx={headerSx}>Monto</TableCell>
						<TableCell sx={headerSx}>Estado</TableCell>
						<TableCell sx={headerSx}>Creado</TableCell>
						<TableCell sx={headerSx} align="right">
							URL de pago
						</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{links.map((link) => (
						<LinkRow key={link.id} link={link} />
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
});

export default LinksTable;
