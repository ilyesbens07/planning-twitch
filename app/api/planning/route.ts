import { NextResponse } from 'next/server';
import { getPlanningData } from '@/lib/getPlanning';

const BIN_ID = process.env.JSONBIN_BIN_ID;
const API_KEY = process.env.JSONBIN_API_KEY;

export async function GET() {
  const data = await getPlanningData();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const newData = await request.json();
    const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Master-Key': API_KEY || '',
      },
      body: JSON.stringify(newData)
    });
    if (!res.ok) throw new Error('Erreur');
    return NextResponse.json({ message: 'Succès' });
  } catch (error) {
    return NextResponse.json({ error: 'Erreur écriture' }, { status: 500 });
  }
}
