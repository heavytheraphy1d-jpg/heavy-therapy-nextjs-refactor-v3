export function normalizePhone(phone:string){ const n=phone.replace(/[^0-9]/g,''); if(n.startsWith('0')) return `62${n.slice(1)}`; if(n.startsWith('62')) return n; return n; }
