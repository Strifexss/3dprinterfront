export async function PUT(req: NextRequest, { params }: RouteContext) {
	if (!AUTH_SERVER_URL) {
		return NextResponse.json({ error: 'AUTH_SERVER_URL is not configured' }, { status: 500 });
	}

	const token = getBearerToken(req);
	if (!token) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	const resolvedParams = await params;
	const printerId = resolvedParams?.id?.trim();
	if (!printerId) {
		return NextResponse.json({ error: 'Printer id is required' }, { status: 400 });
	}

	const body = await req.json();
	const url = buildAuthUrl(`${PRINTERS_PATH}/${encodeURIComponent(printerId)}`);

	const upstreamRes = await fetch(url, {
		method: 'PUT',
		headers: {
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
			Accept: 'application/json',
		},
		body: JSON.stringify(body),
		cache: 'no-store',
	});

	const data = await parseJsonSafe<unknown>(upstreamRes);
	if (!upstreamRes.ok) {
		return NextResponse.json(data ?? { error: 'Printers server error' }, { status: upstreamRes.status });
	}

	return NextResponse.json(data, { status: upstreamRes.status });
}
import { NextRequest, NextResponse } from 'next/server';
import { ACCESS_TOKEN_COOKIE_NAME, AUTH_SERVER_URL, buildAuthUrl, parseJsonSafe } from '../../auth/_utils';

const PRINTERS_PATH = '/printers';

type RouteContext = {
	params: Promise<{
		id: string;
	}>;
};

const getBearerToken = (req: NextRequest): string | null => {
	const authHeader = req.headers.get('authorization');
	if (authHeader?.toLowerCase().startsWith('bearer ')) {
		return authHeader.slice(7).trim();
	}
	return req.cookies.get(ACCESS_TOKEN_COOKIE_NAME)?.value ?? null;
};

export async function GET(req: NextRequest, { params }: RouteContext) {
	if (!AUTH_SERVER_URL) {
		return NextResponse.json({ error: 'AUTH_SERVER_URL is not configured' }, { status: 500 });
	}

	const token = getBearerToken(req);
	if (!token) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	const resolvedParams = await params;
	const printerId = resolvedParams?.id?.trim();
	if (!printerId) {
		return NextResponse.json({ error: 'Printer id is required' }, { status: 400 });
	}

	const url = buildAuthUrl(`${PRINTERS_PATH}/${encodeURIComponent(printerId)}`);
	const upstreamRes = await fetch(url, {
		method: 'GET',
		headers: {
			Authorization: `Bearer ${token}`,
			Accept: 'application/json',
		},
		cache: 'no-store',
	});

	const data = await parseJsonSafe<unknown>(upstreamRes);
	if (!upstreamRes.ok) {
		return NextResponse.json(data ?? { error: 'Printers server error' }, { status: upstreamRes.status });
	}

	return NextResponse.json(data);
}

export async function DELETE(req: NextRequest, { params }: RouteContext) {
	if (!AUTH_SERVER_URL) {
		return NextResponse.json({ error: 'AUTH_SERVER_URL is not configured' }, { status: 500 });
	}

	const token = getBearerToken(req);
	if (!token) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	const resolvedParams = await params;
	const printerId = resolvedParams?.id?.trim();
	if (!printerId) {
		return NextResponse.json({ error: 'Printer id is required' }, { status: 400 });
	}

	const url = buildAuthUrl(`${PRINTERS_PATH}/${encodeURIComponent(printerId)}`);
	const upstreamRes = await fetch(url, {
		method: 'DELETE',
		headers: {
			Authorization: `Bearer ${token}`,
			Accept: 'application/json',
		},
		cache: 'no-store',
	});

	const data = await parseJsonSafe<unknown>(upstreamRes);
	if (!upstreamRes.ok) {
		return NextResponse.json(data ?? { error: 'Printers server error' }, { status: upstreamRes.status });
	}

	if (upstreamRes.status === 204) {
		return new NextResponse(null, { status: 204 });
	}

	return NextResponse.json(data ?? { success: true }, { status: upstreamRes.status });
}
