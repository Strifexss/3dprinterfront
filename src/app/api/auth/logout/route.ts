import { NextRequest, NextResponse } from 'next/server';
import {
	AUTH_REVOKE_PATH,
	AUTH_SERVER_URL,
	REFRESH_COOKIE_NAME,
	buildAuthUrl,
	clearRefreshCookie,
	parseJsonSafe,
} from '../_utils';

export async function POST(req: NextRequest) {
	const refreshToken = req.cookies.get(REFRESH_COOKIE_NAME)?.value;
	const res = NextResponse.json({ ok: true });
	clearRefreshCookie(res);
	if (!AUTH_SERVER_URL || !refreshToken) {
		return res;
	}

	try {
		const authRes = await fetch(buildAuthUrl(AUTH_REVOKE_PATH), {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ refreshToken }),
		});
		if (!authRes.ok) {
			await parseJsonSafe(authRes);
		}
	} catch {
		return res;
	}

	return res;
}
