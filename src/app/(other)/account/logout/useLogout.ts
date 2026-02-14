import { useAuthContext } from '@/common/context/useAuthContext';
import { useEffect } from 'react';

export default function useLogout() {
	const { logout } = useAuthContext();

	useEffect(() => {
		void logout();
	}, [logout]);
}
