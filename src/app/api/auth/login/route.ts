import { NextRequest, NextResponse } from 'next/server';
import {
	AUTH_LOGIN_PATH,
	AUTH_SERVER_URL,
	buildAuthUrl,
	parseJsonSafe,
	setRefreshCookie,
	setAccessTokenCookie,
} from '../_utils';

type LoginRequest = {
	email: string;
	password: string;
};

type LoginResponse = {
	accessToken?: string;
	refreshToken?: string;
	expiresIn?: number;
	token?: string;
};

export async function POST(req: NextRequest) {
	if (!AUTH_SERVER_URL) {
		return NextResponse.json({ error: 'AUTH_SERVER_URL is not configured' }, { status: 500 });
	}

	const body = await req.json().catch(() => null);
	if (!body?.email || !body?.password) {
		return NextResponse.json({ error: 'Missing email or password' }, { status: 400 });
	}

	const authRes = await fetch(buildAuthUrl(AUTH_LOGIN_PATH), {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email: body.email, password: body.password }),
	});

	if (!authRes.ok) {
		const errorBody = await parseJsonSafe(authRes);
		return NextResponse.json(errorBody ?? { error: 'Auth server error' }, { status: authRes.status });
	}

	const data = await parseJsonSafe<LoginResponse>(authRes);
    
	const accessToken = data?.accessToken ?? data?.token;
	if (!accessToken) {
		return NextResponse.json({ error: 'Auth server response missing access token' }, { status: 502 });
	}

    const res = NextResponse.json({ accessToken, expiresIn: data?.expiresIn ?? null });
    setAccessTokenCookie(res, accessToken);
    if (data?.refreshToken) {
        setRefreshCookie(res, data.refreshToken);
    }
    return res;
}
