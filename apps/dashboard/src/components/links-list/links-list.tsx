import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import { useLinks } from '@/hooks/useLinks';
import EmptyState from '@/components/empty-state';
import LinksTable from '@/components/links-table';
import PaymentLinkCard from '@/components/payment-link-card';

function LoadingSkeleton() {
	return (
		<div className="flex flex-col gap-3">
			{[0, 1, 2].map((i) => (
				<Skeleton key={i} variant="rectangular" height={68} sx={{ borderRadius: '12px' }} />
			))}
		</div>
	);
}

export default function LinksList() {
	const { data: links, isLoading, isError } = useLinks();

	if (isError) {
		return (
			<Alert severity="error" sx={{ borderRadius: '12px' }}>
				No se pudieron cargar las ligas. Verifica que la API esté corriendo en el puerto 3001.
			</Alert>
		);
	}

	if (isLoading) {
		return <LoadingSkeleton />;
	}

	if (!links?.length) {
		return <EmptyState />;
	}

	return (
		<>
			<div className="hidden tablet:block">
				<LinksTable links={links} />
			</div>
			<div className="flex flex-col gap-4 tablet:hidden">
				{links.map((link) => (
					<PaymentLinkCard key={link.id} link={link} />
				))}
			</div>
		</>
	);
}
