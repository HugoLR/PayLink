import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchLinks, createLink } from '@/api/links';
import type { CreateLinkPayload } from '@/types/paymentLink';

export const LINKS_QUERY_KEY = ['links'] as const;

export function useLinks() {
	return useQuery({
		queryKey: LINKS_QUERY_KEY,
		queryFn: fetchLinks,
	});
}

export function useCreateLink() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: (payload: CreateLinkPayload) => createLink(payload),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: LINKS_QUERY_KEY });
		},
	});
}
