import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: { action: string } }
) {
  try {
    const apiUrl = process.env.API_BASE ?? 'http://api:8000';
    const action = params.action;
    
    if (!['login', 'register'].includes(action)) {
      return NextResponse.json({ detail: 'Invalid action' }, { status: 400 });
    }

    const body = await request.json();
    
    const res = await fetch(`${apiUrl}/auth/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ detail: 'Internal Server Error' }, { status: 500 });
  }
}
