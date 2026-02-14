import { NextRequest, NextResponse } from 'next/server';
import {
	AUTH_REFRESH_PATH,
	AUTH_SERVER_URL,
	REFRESH_COOKIE_NAME,
	buildAuthUrl,
	clearRefreshCookie,
	parseJsonSafe,
	setRefreshCookie,
} from '../_utils';

type RefreshResponse = {
	accessToken: string;
	refreshToken?: string;
	expiresIn?: number;
};

export async function POST(req: NextRequest) {
	if (!AUTH_SERVER_URL) {
		return NextResponse.json({ error: 'AUTH_SERVER_URL is not configured' }, { status: 500 });
	}

	const refreshToken = req.cookies.get(REFRESH_COOKIE_NAME)?.value;
	if (!refreshToken) {
		const res = NextResponse.json({ error: 'Missing refresh token' }, { status: 401 });
		clearRefreshCookie(res);
		return res;
	}

	const authRes = await fetch(buildAuthUrl(AUTH_REFRESH_PATH), {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ refreshToken }),
	});

	if (!authRes.ok) {
		const res = NextResponse.json({ error: 'Refresh failed' }, { status: 401 });
		clearRefreshCookie(res);
		return res;
	}

	const data = await parseJsonSafe<RefreshResponse>(authRes);
	if (!data?.accessToken) {
		const res = NextResponse.json({ error: 'Auth server response missing access token' }, { status: 502 });
		clearRefreshCookie(res);
		return res;
	}

	const res = NextResponse.json({ accessToken: data.accessToken, expiresIn: data.expiresIn ?? null });
	if (data.refreshToken) {
		setRefreshCookie(res, data.refreshToken);
	}
	return res;
}
