import { NextResponse } from 'next/server';

export async function GET() {
  const res = await fetch('https://api.elevenlabs.io/v1/voices', {
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY! },
  });
  const data = await res.json();
  return NextResponse.json({ voices: data.voices });
}
