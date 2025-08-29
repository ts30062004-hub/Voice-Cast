import { NextResponse } from 'next/server';

export async function POST(req) {
  const { text, voiceId } = await req.json();

  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'xi-api-key': process.env.ELEVENLABS_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_monolingual_v1',
      voice_settings: {
        stability: 0.75,
        similarity_boost: 0.75,
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    return NextResponse.json({ error: 'TTS failed', details: errorData }, { status: 500 });
  }

  const arrayBuffer = await response.arrayBuffer();
  const base64Audio = Buffer.from(arrayBuffer).toString('base64');
  return NextResponse.json({ audioUrl: `data:audio/mpeg;base64,${base64Audio}` });
}
