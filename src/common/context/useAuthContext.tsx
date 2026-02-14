'use client';
import type { ChildrenType } from '@/types/component-props';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loginRequest, logoutRequest, refreshAccessToken } from '@/lib/authClient';
import { parseCookies } from "nookies";

export type AuthContextType = {
	accessToken: string | null;
	isAuthenticated: boolean;
	isInitializing: boolean;
	login: (email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
	setAccessToken: (token: string | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuthContext() {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error('useAuthContext must be used within an AuthProvider');
	}
	return context;
}


export function AuthProvider({ children }: ChildrenType) {
	// Lê o access token do cookie HttpOnly no carregamento inicial (SSR/CSR)
	const [accessToken, setAccessToken] = useState<string | null>(() => {
		if (typeof window === 'undefined') return null;
		const cookies = parseCookies();
		return cookies['access_token'] ?? null;
	});
	const [isInitializing, setIsInitializing] = useState(false);

	const login = useCallback(async (email: string, password: string) => {
		const data = await loginRequest(email, password);
		setAccessToken(data.accessToken);
	}, []);

	const logout = useCallback(async () => {
		await logoutRequest();
		setAccessToken(null);
	}, []);

	const value = useMemo(
		() => ({
			accessToken,
			isAuthenticated: Boolean(accessToken),
			isInitializing,
			login,
			logout,
			setAccessToken,
		}),
		[accessToken, isInitializing, login, logout, setAccessToken]
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
