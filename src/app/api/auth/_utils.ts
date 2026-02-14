import { NextResponse } from 'next/server';

const DEFAULT_MAX_AGE = 60 * 60 * 24 * 30;

export const AUTH_SERVER_URL = process.env.API_URL ?? '';
export const AUTH_LOGIN_PATH = '/login';
export const AUTH_REFRESH_PATH = '/refresh';
export const AUTH_REVOKE_PATH = '/logout';

export const ACCESS_TOKEN_COOKIE_NAME = 'access_token';
export const REFRESH_COOKIE_NAME = 'refresh_token';
export const REFRESH_COOKIE_MAX_AGE = Number(process.env.AUTH_REFRESH_MAX_AGE ?? DEFAULT_MAX_AGE);

export const buildAuthUrl = (path: string) => {
	const base = AUTH_SERVER_URL.replace(/\/$/, '');
	const suffix = path.startsWith('/') ? path : `/${path}`;
	return `${base}${suffix}`;
};

export const parseJsonSafe = async <T>(res: Response): Promise<T | null> => {
	try {
		return (await res.json()) as T;
	} catch {
		return null;
	}
};


export const setAccessTokenCookie = (res: NextResponse, token: string) => {
       res.cookies.set(ACCESS_TOKEN_COOKIE_NAME, token, {
	       httpOnly: true,
	       secure: process.env.NODE_ENV === 'production',
	       sameSite: 'lax',
	       path: '/',
	       maxAge: 60 * 15, // 15 minutos
       });
};

export const clearAccessTokenCookie = (res: NextResponse) => {
       res.cookies.set(ACCESS_TOKEN_COOKIE_NAME, '', {
	       httpOnly: true,
	       secure: process.env.NODE_ENV === 'production',
	       sameSite: 'lax',
	       path: '/',
	       maxAge: 0,
       });
};

export const setRefreshCookie = (res: NextResponse, token: string) => {
       res.cookies.set(REFRESH_COOKIE_NAME, token, {
	       httpOnly: true,
	       secure: process.env.NODE_ENV === 'production',
	       sameSite: 'lax',
	       path: '/',
	       maxAge: Number.isFinite(REFRESH_COOKIE_MAX_AGE) ? REFRESH_COOKIE_MAX_AGE : DEFAULT_MAX_AGE,
       });
};

export const clearRefreshCookie = (res: NextResponse) => {
	res.cookies.set(REFRESH_COOKIE_NAME, '', {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		path: '/',
		maxAge: 0,
	});
};
