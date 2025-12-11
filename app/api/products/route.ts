import { NextResponse } from 'next/server';
import products from '@/demo_products.json';

export async function GET() {
  return NextResponse.json({ success: true, data: products, count: products.length });
}
