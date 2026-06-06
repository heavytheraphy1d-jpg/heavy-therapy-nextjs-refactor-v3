import { prisma } from '@/lib/db/prisma';
import { generateOrderId } from '@/utils/generateOrderId';

export function createDraftOrderId(){ return generateOrderId(); }

export async function updateOrderStatus(input:{ orderId:string; status:any; note?:string; adminId?:string }){
  return prisma.order.update({
    where:{ orderId:input.orderId },
    data:{ orderStatus:input.status, statusHistory:{ create:{ status:input.status, note:input.note, createdById:input.adminId } } },
    include:{ statusHistory:true, shipment:true, payment:true }
  });
}
