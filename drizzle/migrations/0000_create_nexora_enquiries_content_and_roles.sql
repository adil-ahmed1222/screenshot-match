create type public.app_role as enum ('admin', 'moderator', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);

create index user_roles_user_id_idx on public.user_roles (user_id);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create table public.course_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  phone text not null check (char_length(phone) between 7 and 24),
  course text not null check (char_length(course) between 2 and 160),
  qualification text not null check (char_length(qualification) between 2 and 160),
  message text not null default '' check (char_length(message) <= 2000),
  status text not null default 'New' check (status in ('New', 'Contacted', 'Interested', 'Enrolled', 'Closed')),
  created_at timestamptz not null default now()
);

create index course_enquiries_created_at_idx on public.course_enquiries (created_at desc, id desc);
create index course_enquiries_course_idx on public.course_enquiries (course);
create index course_enquiries_status_idx on public.course_enquiries (status);

grant insert on public.course_enquiries to anon, authenticated;
grant select, update, delete on public.course_enquiries to authenticated;
grant all on public.course_enquiries to service_role;
alter table public.course_enquiries enable row level security;

create policy "Visitors can submit enquiries"
on public.course_enquiries for insert to anon, authenticated
with check (status = 'New');

create policy "Administrators can read enquiries"
on public.course_enquiries for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Administrators can update enquiries"
on public.course_enquiries for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create policy "Administrators can delete enquiries"
on public.course_enquiries for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create table public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

grant select on public.site_content to anon, authenticated;
grant update on public.site_content to authenticated;
grant all on public.site_content to service_role;
alter table public.site_content enable row level security;

create policy "Anyone can read public site content"
on public.site_content for select to anon, authenticated
using (true);

create policy "Administrators can update site content"
on public.site_content for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create policy "Users can read their own roles and administrators can read roles"
on public.user_roles for select to authenticated
using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

do $$
begin
  if exists (select 1 from pg_policies where roles && array['public', 'anon']::name[] and concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') then
    raise exception 'a policy that calls has_role still applies to anon';
  end if;
end $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

insert into public.site_content (key, value) values
  ('settings', '{"phone":"+91 8688623578","whatsapp":"918688623578","email":null,"socials":[]}'::jsonb),
  ('testimonials', '[]'::jsonb),
  ('course_overrides', '{}'::jsonb),
  ('faqs', $$[
    {"question":"What programmes does Nexora Institute offer?","answer":"Nexora offers seven programmes across Data Analytics, Data Science, AI/ML, AI Agents and Automation, Forward Deployment Engineering, Business Analysis and AI tool integration."},
    {"question":"Which programme is suitable for beginners?","answer":"The right starting point depends on your background and goals. Data Analytics, Business Analyst and AI Integration can be accessible starting points; speak with an advisor for a personalised recommendation."},
    {"question":"Do the programmes include practical projects?","answer":"Yes. The learning approach centres on practical exercises and example projects that help you apply concepts and build a portfolio of work."},
    {"question":"Can non-technical students learn AI?","answer":"Yes, motivated learners from non-technical backgrounds can begin learning AI. The most suitable programme and preparation path depend on your current skills and goals."},
    {"question":"What is the difference between Data Science and Data Analytics?","answer":"Data Analytics focuses on interpreting data and communicating business insights. Data Science goes further into statistics, predictive modelling and machine learning."},
    {"question":"What are AI Agents and Automation?","answer":"AI agents use models, tools and workflows to pursue tasks with some autonomy. Automation connects those capabilities to repeatable business processes and integrations."},
    {"question":"How can I enquire about programme fees?","answer":"Contact the Nexora enquiry team on WhatsApp or submit the enquiry form. The team will share current programme details directly."},
    {"question":"How can I speak with a course advisor?","answer":"Submit the counselling form or use the WhatsApp button to contact Nexora directly on +91 8688623578."}
  ]$$::jsonb);