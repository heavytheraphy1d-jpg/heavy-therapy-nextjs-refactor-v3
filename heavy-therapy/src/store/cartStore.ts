import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types/product';

type CartItem = { productId:string; slug:string; name:string; price:number; image:string; size:string; quantity:number };
type CartState={ items:CartItem[]; add:(product:Product,size:string,quantity?:number)=>void; remove:(key:string)=>void; updateQty:(key:string,quantity:number)=>void; clear:()=>void; subtotal:()=>number; count:()=>number };
const keyOf=(item:{productId:string;size:string})=>`${item.productId}:${item.size}`;
export const useCartStore=create<CartState>()(persist((set,get)=>({
  items:[],
  add:(product,size,quantity=1)=>set(state=>{ const key=`${product.id}:${size}`; const existing=state.items.find(item=>keyOf(item)===key); if(existing){ return {items:state.items.map(item=>keyOf(item)===key?{...item,quantity:item.quantity+quantity}:item)}; } return {items:[...state.items,{productId:product.id,slug:product.slug,name:product.name,price:product.price,image:product.images[0],size,quantity}]}; }),
  remove:(key)=>set(state=>({items:state.items.filter(item=>keyOf(item)!==key)})),
  updateQty:(key,quantity)=>set(state=>({items:state.items.map(item=>keyOf(item)===key?{...item,quantity:Math.max(1,quantity)}:item)})),
  clear:()=>set({items:[]}),
  subtotal:()=>get().items.reduce((sum,item)=>sum+item.price*item.quantity,0),
  count:()=>get().items.reduce((sum,item)=>sum+item.quantity,0)
}),{name:'heavy-therapy-cart'}));
