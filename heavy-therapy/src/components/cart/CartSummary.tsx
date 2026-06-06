import { formatCurrency } from '@/utils/formatCurrency';
export function CartSummary({total=0}:{total?:number}){ return <aside className="heavy-card p-6"><h2 className="mb-4 text-xl font-bold">Cart Summary</h2><p>Total: {formatCurrency(total)}</p><a href="/checkout" className="heavy-button heavy-button-primary mt-6 w-full">Checkout</a></aside>; }
