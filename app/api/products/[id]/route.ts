import { NextResponse } from 'next/server';
import products from '@/demo_products.json';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const product = products.find((p: any) => p.id === params.id);
  if (!product) {
    return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: product });
}
