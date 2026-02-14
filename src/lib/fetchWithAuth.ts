'use client';

import { useCallback } from 'react';
import { useAuthContext } from '@/common/context/useAuthContext';
import { refreshAccessToken } from './authClient';

type FetchWithAuth = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

const runFetch = async (
	request: Request,
	accessToken: string | null,
): Promise<Response> => {
	const headers = new Headers(request.headers);
	if (accessToken && !headers.has('Authorization')) {
		headers.set('Authorization', `Bearer ${accessToken}`);
	}

	return fetch(
		new Request(request, {
			headers,
		})
	);
};

const fetchWithAuthInternal = async (
	input: RequestInfo | URL,
	init: RequestInit | undefined,
	accessToken: string | null,
	setAccessToken: (token: string | null) => void,
	logout: () => Promise<void>,
): Promise<Response> => {
	const request = new Request(input, init);
	let response = await runFetch(request.clone(), accessToken);

	if (response.status !== 401) {
		return response;
	}

	const refreshedToken = await refreshAccessToken();
	if (!refreshedToken) {
		await logout();
		return response;
	}

	setAccessToken(refreshedToken);
	response = await runFetch(request.clone(), refreshedToken);
	return response;
};

export const useFetchWithAuth = (): FetchWithAuth => {
	const { accessToken, setAccessToken, logout } = useAuthContext();

	return useCallback(
		(input: RequestInfo | URL, init?: RequestInit) =>
			fetchWithAuthInternal(input, init, accessToken, setAccessToken, logout),
		[accessToken, setAccessToken, logout]
	);
};
