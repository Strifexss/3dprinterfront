'use client';

import { useAuthContext } from '@/common/context/useAuthContext';
import { useEffect } from 'react';

export default function useUser() {
	const { user, setUser } = useAuthContext();

	useEffect(() => {
		if (!user && typeof window !== 'undefined') {
			const stored = localStorage.getItem('user');
			if (stored) setUser(JSON.parse(stored));
		}
	}, [user, setUser]);

	return { data: user, setUser };
}
