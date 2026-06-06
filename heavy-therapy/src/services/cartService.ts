export function calculateSubtotal(items:{ price:number; quantity:number }[]){ return items.reduce((sum,item)=>sum + item.price * item.quantity, 0); }
export function assertStock(quantity:number, stock:number){ if(quantity > stock) throw new Error('Stok tidak mencukupi.'); }
