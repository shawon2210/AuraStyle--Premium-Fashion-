import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ success: true, message: 'Item added to cart', data: body });
}

export async function GET() {
  return NextResponse.json({ success: true, data: [], message: 'Cart is empty' });
}
