// filepath: web/src/app/api/menu/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiUrl = process.env.API_BASE ?? 'http://api:8000';
    const res = await fetch(`${apiUrl}/menu`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch from API');
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}