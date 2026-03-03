import { NextRequest, NextResponse } from 'next/server';
import { ACCESS_TOKEN_COOKIE_NAME, AUTH_SERVER_URL, buildAuthUrl, parseJsonSafe } from '../auth/_utils';

const PRODUCTS_PATH = '/products';

const getBearerToken = (req: NextRequest): string | null => {
    const authHeader = req.headers.get('authorization');
    if (authHeader?.toLowerCase().startsWith('bearer ')) {
        return authHeader.slice(7).trim();
    }
    return req.cookies.get(ACCESS_TOKEN_COOKIE_NAME)?.value ?? null;
};

export async function GET(req: NextRequest) {
    if (!AUTH_SERVER_URL) {
        return NextResponse.json({ error: 'AUTH_SERVER_URL is not configured' }, { status: 500 });
    }

    const token = getBearerToken(req);
    if (!token) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const queryString = req.nextUrl.searchParams.toString();
    const url = `${buildAuthUrl(PRODUCTS_PATH)}${queryString ? `?${queryString}` : ''}`;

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
        return NextResponse.json(data ?? { error: 'Products server error' }, { status: upstreamRes.status });
    }

    return NextResponse.json(data ?? []);
}

export async function POST(req: NextRequest) {
    if (!AUTH_SERVER_URL) {
        return NextResponse.json({ error: 'AUTH_SERVER_URL is not configured' }, { status: 500 });
    }

    const token = getBearerToken(req);
    if (!token) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let body: any = null;
    try {
        body = await req.json();
    } catch (e) {
        return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const url = buildAuthUrl(PRODUCTS_PATH);
    const upstreamRes = await fetch(url, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        cache: 'no-store',
    });

    const data = await parseJsonSafe<unknown>(upstreamRes);
    if (!upstreamRes.ok) {
        return NextResponse.json(data ?? { error: 'Products server error' }, { status: upstreamRes.status });
    }

    return NextResponse.json(data ?? {});
}
