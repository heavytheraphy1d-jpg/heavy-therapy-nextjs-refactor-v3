import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/lib/auth/password';
const prisma = new PrismaClient();
async function main(){
  const userRole = await prisma.role.upsert({ where:{ name:'user' }, update:{}, create:{ name:'user' } });
  const adminRole = await prisma.role.upsert({ where:{ name:'admin' }, update:{}, create:{ name:'admin' } });
  await prisma.role.upsert({ where:{ name:'superadmin' }, update:{}, create:{ name:'superadmin' } });
  const category = await prisma.category.upsert({ where:{ slug:'streetwear' }, update:{}, create:{ name:'Streetwear', slug:'streetwear' } });
  const products = [
    { id:'white-tee', name:'Heavy Therapy White Tee', slug:'heavy-therapy-white-tee', price:120000, color:'White', image:'/assets/products/white-tee.png' },
    { id:'black-tee', name:'Heavy Therapy Black Tee', slug:'heavy-therapy-black-tee', price:120000, color:'Black', image:'/assets/products/black-tee.png' },
    { id:'long-sleeve', name:'Heavy Therapy Long Sleeve', slug:'heavy-therapy-long-sleeve', price:130000, color:'Black', image:'/assets/products/longsleeve.png' }
  ];
  for (const item of products) {
    const product = await prisma.product.upsert({ where:{ slug:item.slug }, update:{}, create:{ id:item.id, name:item.name, slug:item.slug, price:item.price, color:item.color, description:`${item.name} premium streetwear piece by Heavy Therapy.`, active:true, categoryId:category.id } });
    await prisma.productImage.upsert({ where:{ id:`${product.id}-main` }, update:{ url:item.image }, create:{ id:`${product.id}-main`, productId:product.id, url:item.image, alt:item.name } });
    for (const size of ['S','M','L','XL']) await prisma.productVariant.upsert({ where:{ productId_size:{ productId:product.id, size } }, update:{ stock:10 }, create:{ productId:product.id, size, stock:10, sku:`${item.slug}-${size}` } });
  }
  await prisma.user.upsert({ where:{ email: process.env.ADMIN_EMAIL || 'admin@heavytherapy.local' }, update:{ roleId:adminRole.id }, create:{ name:'Heavy Therapy Admin', email:process.env.ADMIN_EMAIL || 'admin@heavytherapy.local', passwordHash: await hashPassword(process.env.ADMIN_PASSWORD || 'ChangeThisAdmin123!'), roleId:adminRole.id, emailVerified:new Date() } });
  await prisma.user.upsert({ where:{ email:'customer@example.com' }, update:{}, create:{ name:'Demo Customer', email:'customer@example.com', phone:'6280000000001', roleId:userRole.id, emailVerified:new Date(), phoneVerifiedAt:new Date(), passwordHash: await hashPassword('Customer123!') } });
}
main().finally(async()=>prisma.$disconnect());
