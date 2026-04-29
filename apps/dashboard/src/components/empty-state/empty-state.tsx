export default function EmptyState() {
	return (
		<div className="flex flex-col items-center justify-center py-24 text-center">
			<div
				className="w-16 h-16 flex items-center justify-center mb-6"
				style={{ backgroundColor: '#f4f4f4', borderRadius: '20px' }}
			>
				<svg
					width="28"
					height="28"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#8d969e"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
					<path d="M10.172 13.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
				</svg>
			</div>
			<h3
				className="font-display font-medium mb-2"
				style={{ fontSize: '1.5rem', lineHeight: 1.33, color: '#191c1f' }}
			>
				Sin ligas de pago
			</h3>
			<p style={{ fontSize: '1rem', lineHeight: 1.5, color: '#505a63' }}>
				Crea tu primera liga para comenzar a recibir pagos.
			</p>
		</div>
	);
}
