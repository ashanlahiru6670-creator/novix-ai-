
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const apiKey = process.env.MAGIC_HOUR_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Magic Hour API key is missing' },
        { status: 500 }
      );
    }

    const { prompt, duration, aspectRatio } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Please enter a prompt' },
        { status: 400 }
      );
    }

    const seconds = Math.min(
      10,
      Math.max(1, Number(duration) || 5)
    );

    const response = await fetch(
      'https://api.magichour.ai/v1/text-to-video',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': crypto.randomUUID(),
        },
        body: JSON.stringify({
          end_seconds: seconds,
          aspect_ratio: aspectRatio || '16:9',
          model: 'ltx-2.5',
          resolution: '480p',
          style: { prompt },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Video generation failed' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      projectId: data.id,
      creditsCharged: data.credits_charged,
    });

  } catch {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}
