import { NextRequest, NextResponse } from 'next/server';

// Simple server-side proxy to avoid client-side CORS issues.
// Forward the incoming message to the upstream chatbot API and return its JSON response.
// Configure the upstream URL via env var CHATBOT_API_URL if desired.

const UPSTREAM_URL = process.env.CHATBOT_API_URL || 'https://api.chatbot.saturnalia.in/chat';
const REQUEST_TIMEOUT_MS = 15000; // 15s safeguard

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { message } = body as { message?: string };
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Missing "message" in request body.' },
        { status: 400 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    let upstreamResponse: Response;
    try {
      upstreamResponse = await fetch(UPSTREAM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!upstreamResponse.ok) {
      const text = await upstreamResponse.text();
      return NextResponse.json(
        { error: 'Upstream error', status: upstreamResponse.status, detail: text?.slice(0, 500) },
        { status: 502 }
      );
    }

    // Assume upstream returns JSON with { response: string }
    const data = await upstreamResponse.json();
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      return NextResponse.json({ error: 'Request to upstream timed out.' }, { status: 504 });
    }
    return NextResponse.json({ error: 'Internal proxy error', detail: err?.message }, { status: 500 });
  }
}

export const dynamic = 'force-dynamic'; // Ensure this route is never statically optimized.
