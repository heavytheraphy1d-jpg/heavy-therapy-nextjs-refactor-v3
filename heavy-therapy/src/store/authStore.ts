import { create } from 'zustand';
export const useAuthStore=create<{ready:boolean; setReady:(v:boolean)=>void}>((set)=>({ready:false,setReady:(ready)=>set({ready})}));
