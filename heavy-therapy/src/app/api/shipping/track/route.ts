import { NextResponse } from 'next/server';
import { trackShipment } from '@/lib/shipping/tracking';
export async function POST(req:Request){ const { courier, trackingNumber } = await req.json(); return NextResponse.json(await trackShipment(courier, trackingNumber)); }
