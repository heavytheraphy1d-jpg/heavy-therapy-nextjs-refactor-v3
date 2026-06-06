export function generateOrderId(){ const stamp=new Date().toISOString().slice(0,10).replace(/-/g,''); return `HT-${stamp}-${Math.random().toString(36).slice(2,8).toUpperCase()}`; }
