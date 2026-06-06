import PDFDocument from 'pdfkit';
import { formatCurrency } from '@/utils/formatCurrency';

type InvoiceItem = { name:string; size:string; quantity:number; price:number; subtotal:number };
export function createInvoicePdfBuffer(order:{ orderId:string; total:number; customerName:string; items?: InvoiceItem[] }){
  return new Promise<Buffer>((resolve) => {
    const doc = new PDFDocument({ margin: 48 });
    const chunks: Buffer[] = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.fontSize(24).text('HEAVY THERAPY', { align:'center' });
    doc.fontSize(10).text('Wear the Therapy. Feel the Heavy.', { align:'center' });
    doc.moveDown(2).fontSize(14).text('Invoice');
    doc.fontSize(11).text(`Order ID: ${order.orderId}`);
    doc.text(`Customer: ${order.customerName}`);
    doc.moveDown();
    doc.fontSize(12).text('Items');
    (order.items ?? []).forEach((item)=>{ doc.fontSize(10).text(`${item.name} / ${item.size} x ${item.quantity} - ${formatCurrency(item.subtotal)}`); });
    doc.moveDown().fontSize(13).text(`Total Pembayaran: ${formatCurrency(order.total)}`, { align:'right' });
    doc.end();
  });
}
