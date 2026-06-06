# Heavy Therapy E-commerce

Refactor dari static landing page/catalog menjadi **Next.js full-stack e-commerce** dengan branding konsisten **Heavy Therapy**.

## Fitur yang sudah disiapkan

- Next.js App Router + TypeScript + Tailwind CSS
- Struktur multi-page: Home, Shop, Product Detail, Cart, Checkout, Orders, Tracking, Profile
- Admin area: Dashboard, Products, Orders, Customers, Settings
- Prisma schema untuk User, Auth, Product, Cart, Order, Payment, Shipment, Notification, Admin Activity
- Seed produk awal dari asset lama:
  - Heavy Therapy White Tee — Rp120.000
  - Heavy Therapy Black Tee — Rp120.000
  - Heavy Therapy Long Sleeve — Rp130.000
- NextAuth config: Credentials + Google OAuth
- Password hashing bcrypt
- Unique email dan phone number di database
- Middleware proteksi route user/admin
- Service wrapper untuk Midtrans, Xendit, email, WhatsApp, tracking resi, dan PDF invoice
- Metadata, robots, sitemap e-commerce
- Asset lama dipindahkan ke `public/assets`

## Catatan penting

File `.crdownload` tidak dipakai karena bukan file final project. CTA Shopee lama sudah tidak dipakai pada project baru.

## Setup lokal

```bash
npm install
cp .env.example .env
# isi DATABASE_URL, NEXTAUTH_SECRET, Google OAuth, payment/email/WA API key bila tersedia
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

Buka `http://localhost:3000`.

## Integrasi API key

Fitur payment, WhatsApp, email, dan tracking sudah dibuat sebagai wrapper agar tidak hardcode secret key. Isi `.env` lalu lanjutkan implementasi nyata di:

- `src/lib/payment/midtrans.ts`
- `src/lib/payment/xendit.ts`
- `src/lib/email/mailer.ts`
- `src/lib/whatsapp/whatsapp.ts`
- `src/lib/shipping/tracking.ts`

## Prioritas lanjutan

1. Hubungkan form register/login ke NextAuth + Prisma.
2. Implementasi cart database per user.
3. Implementasi checkout transaction + stock lock.
4. Implementasi Midtrans Snap/Xendit Invoice dan webhook update status.
5. Implementasi admin CRUD produk + upload image Cloudinary/S3.
6. Implementasi NotificationLog, WhatsApp/email real provider, dan invoice PDF endpoint.

## Tahap 2 yang sudah ditambahkan

- Register user via `POST /api/auth/register` dengan validasi Zod, bcrypt, email unique, dan phone unique.
- Email verification scaffold:
  - `POST /api/auth/request-email-verification`
  - `POST /api/auth/verify-email`
- Phone OTP scaffold:
  - `POST /api/auth/request-phone-otp`
  - `POST /api/auth/verify-phone`
- Login form credentials dan Google login sudah client-side.
- Cart sudah menggunakan Zustand persist di browser.
- Product detail sudah dapat add to cart dan buy now.
- Checkout sudah membaca cart, validasi login, email verified, phone verified, stok produk, lalu membuat order, shipment, payment record, dan notification log.
- Admin product API sudah mendukung list dan create product.
- Admin order API sudah mendukung list dan update status/resi.
- PDF invoice route tersedia di `/api/orders/[orderId]/invoice`.

## Catatan integrasi production

Payment, WhatsApp, email, tracking resi, dan upload image masih memakai wrapper/mock ketika API key belum tersedia. Isi `.env` berdasarkan `.env.example`, lalu lengkapi TODO di folder `src/lib/payment`, `src/lib/email`, `src/lib/whatsapp`, dan `src/lib/shipping`.

## Akun demo seed

Admin:
- Email: `admin@heavytherapy.local` atau nilai `ADMIN_EMAIL`
- Password: `ChangeThisAdmin123!` atau nilai `ADMIN_PASSWORD`

Customer demo:
- Email: `customer@example.com`
- Password: `Customer123!`
- Email dan phone sudah verified untuk testing checkout.

## Tahap 3 Update

Versi ini melanjutkan fondasi tahap 2 dengan bagian yang lebih operasional:

- Admin product management sekarang memakai data API/database, bukan lagi product card statis.
- Ditambahkan halaman `/admin/products/new` untuk membuat produk baru.
- Ditambahkan halaman `/admin/products/[id]/edit` untuk edit produk.
- Ditambahkan API detail/update/soft-delete produk di `/api/admin/products/[id]`.
- Delete produk dibuat sebagai soft delete (`active: false`) agar histori order dan invoice tidak rusak.
- Dashboard admin sekarang membaca statistik dari database: total order, revenue paid, pending, paid, diproses, dikirim, produk aktif, dan stok rendah.
- Order table admin sekarang fetch dari `/api/admin/orders` dan mendukung filter status.
- API admin order detail sekarang mendukung `GET /api/admin/orders/[orderId]`.
- Update status order menyimpan `OrderStatusHistory` dan `AdminActivityLog`.
- Webhook Midtrans sekarang memverifikasi signature lalu mengubah `Payment`, `Order.paymentStatus`, `Order.orderStatus`, dan status history.
- Shop dan product detail sekarang mencoba mengambil data dari database, lalu fallback ke seed catalog lama jika database belum tersedia.
- Checkout diberi error handling stok/produk agar response tidak crash.

### Catatan Production Tahap 3

Jalankan seed sebelum testing checkout agar cart memakai ID produk dari database:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Untuk payment real, isi `MIDTRANS_SERVER_KEY`, `MIDTRANS_CLIENT_KEY`, dan endpoint webhook di dashboard Midtrans. Jangan expose `MIDTRANS_SERVER_KEY` ke frontend.
