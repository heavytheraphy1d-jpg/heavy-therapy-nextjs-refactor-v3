import { create } from 'zustand';
export const useOrderStore=create<{selectedOrderId?:string; setSelectedOrderId:(id:string)=>void}>((set)=>({setSelectedOrderId:(selectedOrderId)=>set({selectedOrderId})}));
