create extension if not exists pgcrypto;

create table if not exists public.service_requests (
 id uuid primary key default gen_random_uuid(),
 name text not null, phone text not null, email text,
 service text not null, quantity text, city text not null, details text not null,
 status text not null default 'new' check(status in ('new','quoted','paid','assigned','in_progress','completed','cancelled')),
 quoted_amount_paise integer, assigned_operator uuid, created_at timestamptz not null default now()
);

create table if not exists public.operator_applications (
 id uuid primary key default gen_random_uuid(),
 name text not null, phone text not null, email text not null, city text not null,
 skill text not null, experience text, mode text, plan text not null check(plan in ('monthly','professional')),
 intro text, application_status text not null default 'pending' check(application_status in ('pending','approved','rejected','suspended')),
 payment_status text not null default 'unpaid' check(payment_status in ('unpaid','paid','refunded')),
 membership_expires_at timestamptz, auth_user_id uuid, created_at timestamptz not null default now()
);

create table if not exists public.payments (
 id uuid primary key default gen_random_uuid(),
 application_id uuid not null references public.operator_applications(id),
 plan text not null, amount_paise integer not null,
 razorpay_order_id text unique, razorpay_payment_id text,
 status text not null default 'created', created_at timestamptz not null default now()
);

create table if not exists public.work_assignments (
 id uuid primary key default gen_random_uuid(),
 request_id uuid not null references public.service_requests(id),
 operator_id uuid not null references public.operator_applications(id),
 assigned_by uuid, status text not null default 'assigned',
 agreed_operator_fee_paise integer, due_at timestamptz, created_at timestamptz not null default now()
);

alter table public.service_requests enable row level security;
alter table public.operator_applications enable row level security;
alter table public.payments enable row level security;
alter table public.work_assignments enable row level security;

-- Public can submit service requests and operator applications only.
create policy "public submit service requests" on public.service_requests
for insert to anon, authenticated
with check (status = 'new' and assigned_operator is null and quoted_amount_paise is null);
create policy "public submit operator applications" on public.operator_applications
for insert to anon, authenticated
with check (
  application_status = 'pending'
  and payment_status = 'unpaid'
  and auth_user_id is null
  and membership_expires_at is null
);

-- No public SELECT/UPDATE policies are created. Admin operations use the server-only service role key.
-- Never expose SUPABASE_SERVICE_ROLE_KEY in browser code.
