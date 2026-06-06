import { NextResponse } from 'next/server';
import { initialProducts } from '@/features/products/catalog';
export async function GET(){ return NextResponse.json({ products: initialProducts }); }
