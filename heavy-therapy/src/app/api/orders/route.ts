import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import { prisma } from '@/lib/db/prisma';
export async function GET(){
  const session = await getServerSession(authOptions);
  if(!session?.user) return NextResponse.json({ error:'Unauthorized' }, { status:401 });
  const userId = (session.user as any).id as string;
  const orders = await prisma.order.findMany({ where:{ userId }, include:{ items:true, shipment:true, payment:true }, orderBy:{ createdAt:'desc' } });
  return NextResponse.json({ orders });
}
