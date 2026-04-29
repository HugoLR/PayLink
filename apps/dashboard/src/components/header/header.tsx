import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

interface Props {
	onCreateClick: () => void;
}

export default function Header({ onCreateClick }: Props) {
	return (
		<header className="sticky top-0 z-10 bg-rui-white border-b border-rui-gray-tone">
			<div className="max-w-5xl mx-auto px-4 tablet:px-8 flex items-center justify-between h-16">
				<span className="font-display font-medium text-nav text-rui-dark">PayLink</span>
				<Button
					variant="contained"
					color="primary"
					startIcon={<AddIcon />}
					onClick={onCreateClick}
					sx={{ fontSize: '0.9375rem', padding: '8px 20px', whiteSpace: 'nowrap' }}
				>
					Nueva liga
				</Button>
			</div>
		</header>
	);
}
