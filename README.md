# Secret of a Woman

Luxury Next.js + Supabase e-commerce application for a Nigerian women’s wellness brand.

## Implemented

- Responsive luxury storefront and public policy pages
- Seeded catalogue for all supplied products; unpublished and marked for review until verified
- Persistent cart, quantity controls and WhatsApp checkout
- Pending-order API with Zod validation and Supabase order schema
- Admin routes for overview, products, orders, inventory, customers, staff, logs and settings
- Supabase profiles, staff roles, permissions, RLS and Storage migration
- Inventory transactions and append-only activity-log model
- Sitemap, robots, metadata and professional 404 page

## Local setup

Node.js 22.18+ and npm are recommended.

`

Open http://localhost:3000.

## Connect this app to your Supabase project

The connection has two parts: add your project's API details to this app, then create the app's tables in Supabase. You do not need to install PostgreSQL or share your keys with anyone.

### 1. Add your API details to the app

In Supabase, open your project and go to **Project Settings → API** (in some dashboard versions this is **Project Settings → API Keys**). Copy the **Project URL** and the public **anon** or **publishable** key.

Open `.env.local` in the project root (the same folder as `package.json`) and replace the example values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-PUBLIC-ANON-OR-PUBLISHABLE-KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR-SERVICE-ROLE-OR-SECRET-KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For `SUPABASE_SERVICE_ROLE_KEY`, use the **service_role** key or the server-side **secret** key shown in the dashboard. This powerful key must stay in `.env.local`: do not put it in a `NEXT_PUBLIC_` variable, send it in chat, or commit `.env.local` to Git.

The database password you chose when creating the Supabase project is not used in this file. Do not replace an API key with that password.

### 2. Create the tables in Supabase

In Supabase, open **SQL Editor → New query**. Open `supabase/migrations/20261221000000_initial_schema.sql` from this project, copy all its contents, paste them into the Supabase query editor and click **Run**. A successful run creates the database tables, access policies, image bucket and initial unpublished product records.

### 3. Restart and check the app

Stop the local app if it is running, then start it again so Next.js reads the new environment values:

```bash
npm run dev
```

In Supabase, open **Table Editor** and check for tables such as `products`, `orders` and `profiles`. The seeded catalogue is intentionally unpublished until you verify product details and stock.

If Supabase reports an SQL error, do not rerun repeatedly; copy the error text (not your API keys) and investigate that error first.

## Create the first owner

Public owner registration must remain disabled.

1. Create the owner in Supabase Authentication → Users.
2. Insert the auth UUID into profiles and staff_roles:

```sql
insert into public.profiles (id, full_name, email, role, active)
values ('AUTH_USER_UUID', 'Owner Name', 'owner@example.com', 'OWNER', true);

insert into public.staff_roles (user_id, role)
values ('AUTH_USER_UUID', 'OWNER')
```

Only authenticated users with the OWNER role receive full staff and log access.

## Staff and security

RLS policies enforce role access. OWNER manages staff and settings; Administrator, Product Manager, Order Manager and Customer Support have narrower capabilities. Disable access with `profiles.active=false` or change `staff_roles.role`. Use Supabase Auth recovery for passwords.

## WhatsApp checkout

Checkout validates customer and cart data, saves a pending order through `/api/orders`, then opens `https://wa.me/2347060540118`. WhatsApp opening does not confirm the order or mark it paid. Stock is not deducted until staff confirmation.

## Catalogue safety

The migration seeds Secret Flame (₦15,000), Sirrin Mu Mata (₦5,000), Royal Roots (₦10,000), Herbal Chicken (₦20,000), N’Ima (₦15,000), Back to Virgin (₦15,000), and Ruwan Tabaje with no confirmed price. All remain unpublished and require verified information before publication.

## Deployment

Vercel and Supabase offer free tiers, but limits and commercial-use terms can change. Verify current plans before launch.

1. Push to GitHub and import in Vercel.
2. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` and `NEXT_PUBLIC_SITE_URL`.
3. Deploy and use the generated `*.vercel.app` URL as `NEXT_PUBLIC_SITE_URL`.
4. Add the live URL to Supabase Auth redirect settings.
5. Run the migration and test checkout, RLS and staff accounts.

Do not place the Supabase service-role key in browser code or commit it.
