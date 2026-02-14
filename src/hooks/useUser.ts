'use client';

import { useQuery } from '@tanstack/react-query';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';

type User = {
	id?: string;
	email?: string;
	name?: string;
	[key: string]: unknown;
};

const fetchUser = async (fetchWithAuth: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>) => {
	const res = await fetchWithAuth('/api/me');
	if (!res.ok) {
		throw new Error('Failed to load user');
	}
	return (await res.json()) as User;
};

export default function useUser() {
	const fetchWithAuth = useFetchWithAuth();

	return useQuery({
		queryKey: ['me'],
		queryFn: () => fetchUser(fetchWithAuth),
	});
}
