type HistoryItem = { status: string; note?: string | null; createdAt?: Date | string };
export function OrderStatusTimeline({ history=[] }:{ history?: HistoryItem[] }){
  const fallback=['MENUNGGU_PEMBAYARAN','PEMBAYARAN_BERHASIL','DIPROSES','DIKIRIM_KE_KURIR','DALAM_PERJALANAN','SAMPAI_TUJUAN','SELESAI'];
  const items = history.length ? history : fallback.map(status=>({status}));
  return <ol className="mt-8 grid gap-3">{items.map((item,idx)=><li key={`${item.status}-${idx}`} className="border-l border-white/20 pl-4 text-zinc-300"><b className="text-white">{item.status.replaceAll('_',' ')}</b>{item.note && <p className="text-sm text-zinc-400">{item.note}</p>}{item.createdAt && <p className="text-xs text-zinc-500">{new Date(item.createdAt).toLocaleString('id-ID')}</p>}</li>)}</ol>;
}
