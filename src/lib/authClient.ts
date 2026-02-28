import type { User } from '@/types/User';
export type LoginResponse = {
	accessToken: string;
	expiresIn?: number;
	user?: User;
};

export type RefreshResponse = {
	accessToken: string;
	expiresIn?: number;
	refreshToken?: string;
};

let refreshPromise: Promise<string | null> | null = null;

const parseJsonSafe = async <T>(res: Response): Promise<T | null> => {
	try {
		return (await res.json()) as T;
	} catch {
		return null;
	}
};

export const loginRequest = async (email: string, password: string): Promise<LoginResponse> => {
	const res = await fetch('/api/auth/login', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify({ email, password }),
	});

	if (!res.ok) {
		const data = await parseJsonSafe<{ error?: string; message?: string }>(res);
		throw new Error(data?.error ?? data?.message ?? 'Login failed');
	}

	// Tenta pegar o user do payload, se existir
	const data = await parseJsonSafe<any>(res);
	if (!data?.accessToken) {
		throw new Error('Login did not return access token');
	}
	// Se vier user, retorna junto
	return {
		accessToken: data.accessToken,
		expiresIn: data.expiresIn,
		user: data.user ?? undefined,
	};
};

export const logoutRequest = async (): Promise<void> => {
	await fetch('/api/auth/logout', {
		method: 'POST',
		credentials: 'include',
	});
};

export const refreshAccessToken = async (): Promise<string | null> => {
	if (!refreshPromise) {
		refreshPromise = (async () => {
			const res = await fetch('/api/auth/refresh', {
				method: 'POST',
				credentials: 'include',
			});

			if (!res.ok) {
				return null;
			}

			const data = await parseJsonSafe<RefreshResponse>(res);
			return data?.accessToken ?? null;
		})();
	}

	try {
		return await refreshPromise;
	} finally {
		refreshPromise = null;
	}
};
