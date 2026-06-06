import { NextResponse } from 'next/server';
export async function POST(){ return NextResponse.json({ ok:true, todo:'send email and WhatsApp notification, write NotificationLog.' }); }
