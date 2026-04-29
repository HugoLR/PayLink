import { useState } from 'react';
import Header from '@/components/header';
import LinksList from '@/components/links-list';
import CreateLinkModal from '@/components/create-link-modal';

export default function App() {
	const [modalOpen, setModalOpen] = useState(false);

	return (
		<div className="min-h-screen bg-rui-white">
			<Header onCreateClick={() => setModalOpen(true)} />

			<main className="max-w-5xl mx-auto px-4 tablet:px-8 py-10">
				<h1 className="font-display font-medium text-sub text-rui-dark mb-8">Tus ligas de pago</h1>
				<LinksList />
			</main>

			<CreateLinkModal open={modalOpen} onClose={() => setModalOpen(false)} />
		</div>
	);
}
