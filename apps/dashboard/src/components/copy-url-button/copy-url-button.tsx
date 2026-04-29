import { useState, useCallback } from 'react';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';

interface Props {
	url: string;
}

export default function CopyUrlButton({ url }: Props) {
	const [copied, setCopied] = useState(false);

	const handleCopy = useCallback(async () => {
		await navigator.clipboard.writeText(url);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}, [url]);

	return (
		<Tooltip title={copied ? '¡Copiado!' : 'Copiar URL'}>
			<IconButton
				size="small"
				onClick={handleCopy}
				aria-label="Copiar URL de pago"
				sx={{ color: copied ? '#00a87e' : '#8d969e', flexShrink: 0 }}
			>
				{copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
			</IconButton>
		</Tooltip>
	);
}
