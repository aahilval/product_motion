-- Product Motion member portal schema
-- Run in Supabase SQL Editor or via supabase db push

-- ---------------------------------------------------------------------------
-- Profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  role text not null default 'member' check (role in ('member', 'alumni', 'admin')),
  cohort text,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_authenticated"
  on public.profiles for select
  to authenticated
  using (true);

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      split_part(new.email, '@', 1)
    )
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Alumni directory
-- ---------------------------------------------------------------------------
create table if not exists public.alumni (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text not null,
  role text not null,
  graduation_year int not null,
  email text not null,
  phone text,
  linkedin_url text,
  cohort text,
  created_at timestamptz not null default now()
);

create index if not exists alumni_company_idx on public.alumni (company);

alter table public.alumni enable row level security;

create policy "alumni_select_authenticated"
  on public.alumni for select
  to authenticated
  using (true);

create policy "alumni_insert_authenticated"
  on public.alumni for insert
  to authenticated
  with check (true);

-- ---------------------------------------------------------------------------
-- Mentors + resources
-- ---------------------------------------------------------------------------
create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  company text not null,
  linkedin_url text,
  sort_order int not null default 0
);

create table if not exists public.mentor_resources (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.mentors (id) on delete cascade,
  title text not null,
  type text not null check (type in ('doc', 'sheet', 'pdf', 'link', 'notion')),
  url text not null,
  description text,
  sort_order int not null default 0
);

create index if not exists mentor_resources_mentor_idx on public.mentor_resources (mentor_id);

alter table public.mentors enable row level security;
alter table public.mentor_resources enable row level security;

create policy "mentors_select_authenticated"
  on public.mentors for select
  to authenticated
  using (true);

create policy "mentor_resources_select_authenticated"
  on public.mentor_resources for select
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- General resources (grouped by category in the app)
-- ---------------------------------------------------------------------------
create table if not exists public.general_resources (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  title text not null,
  type text not null,
  url text not null,
  description text,
  sort_order int not null default 0
);

create index if not exists general_resources_category_idx on public.general_resources (category);

alter table public.general_resources enable row level security;

create policy "general_resources_select_authenticated"
  on public.general_resources for select
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- Interview bank
-- ---------------------------------------------------------------------------
create table if not exists public.interview_bank_entries (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text,
  round text,
  type text not null,
  question text not null,
  tips text,
  submitted_by text,
  date date not null,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists interview_bank_date_idx on public.interview_bank_entries (date desc);

alter table public.interview_bank_entries enable row level security;

create policy "interview_bank_select_authenticated"
  on public.interview_bank_entries for select
  to authenticated
  using (true);

create policy "interview_bank_insert_authenticated"
  on public.interview_bank_entries for insert
  to authenticated
  with check (true);

-- ---------------------------------------------------------------------------
-- Projects + tags
-- ---------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  member_name text not null,
  cohort text,
  description text,
  cover_image_url text,
  link text not null,
  date_added date not null default current_date,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.project_tags (
  project_id uuid not null references public.projects (id) on delete cascade,
  tag text not null,
  primary key (project_id, tag)
);

create index if not exists projects_date_idx on public.projects (date_added desc);

alter table public.projects enable row level security;
alter table public.project_tags enable row level security;

create policy "projects_select_authenticated"
  on public.projects for select
  to authenticated
  using (true);

create policy "projects_insert_authenticated"
  on public.projects for insert
  to authenticated
  with check (true);

create policy "project_tags_select_authenticated"
  on public.project_tags for select
  to authenticated
  using (true);

create policy "project_tags_insert_authenticated"
  on public.project_tags for insert
  to authenticated
  with check (true);

-- ---------------------------------------------------------------------------
-- Seed (idempotent: skip if mentors already exist)
-- ---------------------------------------------------------------------------
insert into public.mentors (name, title, company, linkedin_url, sort_order)
select v.name, v.title, v.company, v.linkedin_url, v.sort_order
from (
  values
    ('Sarah Kim', 'Senior PM at Google', 'Google', 'https://linkedin.com/in/', 0),
    ('James Chen', 'Product Lead at Capital One', 'Capital One', 'https://linkedin.com/in/', 1),
    ('Anika Patel', 'PM at Microsoft', 'Microsoft', 'https://linkedin.com/in/', 2),
    ('Michael Torres', 'Group PM at Ford', 'Ford', 'https://linkedin.com/in/', 3)
) as v(name, title, company, linkedin_url, sort_order)
where not exists (select 1 from public.mentors limit 1);

insert into public.mentor_resources (mentor_id, title, type, url, description, sort_order)
select m.id, r.title, r.resource_type, r.url, r.description, r.sort_order
from public.mentors m
inner join (
  values
    ('Sarah Kim', 'Networking Tracker', 'sheet'::text, '#', 'Track your networking outreach, follow-ups, and connections in one place.', 0),
    ('Sarah Kim', 'Microsoft First Round Prep', 'doc', '#', 'Comprehensive guide to acing Microsoft PM first-round interviews.', 1),
    ('Sarah Kim', 'Product Sense Handouts', 'pdf', '#', 'Frameworks and examples for product sense interview questions.', 2),
    ('Sarah Kim', 'Storybank Template', 'notion', '#', 'Organize your behavioral interview stories by competency.', 3),
    ('James Chen', 'Networking Tracker', 'sheet', '#', 'Customized tracker for fintech PM networking.', 0),
    ('James Chen', 'Case Interview Framework', 'doc', '#', 'Step-by-step approach to product case interviews.', 1),
    ('James Chen', 'Estimation Questions Bank', 'pdf', '#', '50+ estimation questions with worked solutions.', 2),
    ('James Chen', 'Storybank Template', 'notion', '#', 'Behavioral story template with STAR format.', 3),
    ('Anika Patel', 'Networking Tracker', 'sheet', '#', 'PM networking outreach template and CRM.', 0),
    ('Anika Patel', 'Microsoft First Round Prep', 'doc', '#', 'Insider tips for Microsoft PM interviews from a current PM.', 1),
    ('Anika Patel', 'Product Sense Handouts', 'pdf', '#', 'Product teardown examples and improvement frameworks.', 2),
    ('Michael Torres', 'Networking Tracker', 'sheet', '#', 'Automotive and mobility PM networking guide.', 0),
    ('Michael Torres', 'Product Sense Handouts', 'pdf', '#', 'Hardware + software product sense frameworks.', 1),
    ('Michael Torres', 'Storybank Template', 'notion', '#', 'Leadership and collaboration story examples.', 2),
    ('Michael Torres', 'PM Career Path Guide', 'link', '#', 'Overview of PM career trajectories in automotive tech.', 3)
) as r(mentor_name, title, resource_type, url, description, sort_order) on m.name = r.mentor_name
where not exists (select 1 from public.mentor_resources limit 1);

insert into public.alumni (name, company, role, graduation_year, email, phone, linkedin_url, cohort)
select v.name, v.company, v.role, v.graduation_year, v.email, v.phone, v.linkedin_url, v.cohort
from (
  values
    ('Jerusha Manoj', 'Google', 'Associate Product Manager', 2025, 'jmanoj@umich.edu', '(734) 555-0101', 'https://linkedin.com/in/', 'Fall 2024'),
    ('Anushka Patel', 'Microsoft', 'Program Manager', 2023, 'apatel@umich.edu', '(734) 555-0102', 'https://linkedin.com/in/', 'Fall 2023'),
    ('Rahul Desai', 'Capital One', 'Product Manager', 2024, 'rdesai@umich.edu', '(734) 555-0103', 'https://linkedin.com/in/', 'Winter 2024'),
    ('Emily Chen', 'Ford', 'Digital Product Manager', 2024, 'echen@umich.edu', '(734) 555-0104', 'https://linkedin.com/in/', 'Fall 2024'),
    ('Marcus Johnson', 'Google', 'Product Manager, Cloud', 2024, 'mjohn@umich.edu', '(734) 555-0105', 'https://linkedin.com/in/', 'Winter 2024'),
    ('Priya Sharma', 'Microsoft', 'Product Manager II', 2025, 'psharma@umich.edu', '(734) 555-0106', 'https://linkedin.com/in/', 'Fall 2024'),
    ('David Kim', 'Capital One', 'Senior Product Analyst', 2023, 'dkim@umich.edu', '(734) 555-0107', 'https://linkedin.com/in/', 'Fall 2023'),
    ('Sofia Rodriguez', 'Ford', 'Product Strategy Manager', 2025, 'srodriguez@umich.edu', '(734) 555-0108', 'https://linkedin.com/in/', 'Winter 2025')
) as v(name, company, role, graduation_year, email, phone, linkedin_url, cohort)
where not exists (select 1 from public.alumni limit 1);

insert into public.general_resources (category, title, type, url, description, sort_order)
select v.category, v.title, v.type, v.url, v.description, v.sort_order
from (
  values
    ('Resume & Applications', 'Ross Resume Template', 'doc', '#', 'Official Ross School of Business resume template for PM applications.', 0),
    ('Resume & Applications', 'Successful Ross Applications', 'pdf', '#', 'Collection of successful Ross application essays and strategies.', 1),
    ('Resume & Applications', 'Ross CDO Resume Tips', 'link', '#', 'Career Development Office resume best practices and formatting guide.', 2),
    ('Resume & Applications', 'Jake''s Resume', 'pdf', '#', 'Strong example resume that landed multiple PM internship offers.', 3),
    ('Resume & Applications', 'Cover Letter Templates', 'doc', '#', 'Customizable cover letter templates for PM roles at top tech companies.', 4),
    ('Networking', 'Networking Outreach Templates', 'doc', '#', 'Cold outreach email and LinkedIn message templates for informational interviews.', 0),
    ('Interview Prep', '2026 Interview Bank', 'sheet', '#', 'Community-updated bank of real PM interview questions. Members add entries after every interview.', 0)
) as v(category, title, type, url, description, sort_order)
where not exists (select 1 from public.general_resources limit 1);

insert into public.interview_bank_entries (company, role, round, type, question, tips, submitted_by, date)
select v.company, v.role, v.round, v.type, v.question, v.tips, v.submitted_by, v.date::date
from (
  values
    ('Google', 'APM Intern', 'First Round', 'Product Sense', 'How would you improve Google Maps for college students?', 'Focus on a specific user pain point and structure your answer with frameworks.', 'Anonymous', '2026-02-15'),
    ('Microsoft', 'PM Intern', 'Final', 'Behavioral', 'Tell me about a time you had to influence without authority.', 'Use STAR format. Be specific about the outcome.', 'Naman J.', '2026-03-01'),
    ('Capital One', 'Product Analyst', 'First Round', 'Case', 'Capital One wants to launch a feature for Gen Z. What would you build?', 'Start with user research, define the problem, then propose solutions.', 'Selay E.', '2026-01-20'),
    ('Ford', 'Digital PM Intern', 'First Round', 'Estimation', 'How many EV charging stations does the US need by 2030?', 'Break it down: number of EVs, average usage, capacity per station.', 'Anonymous', '2026-02-28')
) as v(company, role, round, type, question, tips, submitted_by, date)
where not exists (select 1 from public.interview_bank_entries limit 1);

insert into public.projects (title, member_name, cohort, description, cover_image_url, link, date_added)
select v.title, v.member_name, v.cohort, v.description, v.cover_image_url, v.link, v.date_added::date
from (
  values
    ('Campus Eats Redesign', 'Katie Lee', 'Fall 2024', 'Redesigned the Michigan Dining app ordering flow, reducing checkout time by 40% through user research and iterative prototyping.', '', '#', '2025-12-01'),
    ('FinTrack — Student Budget Tool', 'Duli Kim', 'Fall 2024', 'Built a budgeting dashboard for students that integrates with campus meal plans and tracks spending patterns.', '', '#', '2025-11-15'),
    ('MiRide Carpooling Platform', 'Naman Jain', 'Winter 2025', 'Product strategy and MVP for a carpooling platform connecting U-M students for rides to Detroit Metro Airport.', '', '#', '2026-01-10'),
    ('Study Group Matcher', 'Neelu Jaberi', 'Winter 2025', 'Matching algorithm and interface for students to find compatible study partners based on course, schedule, and study style.', '', '#', '2026-02-01')
) as v(title, member_name, cohort, description, cover_image_url, link, date_added)
where not exists (select 1 from public.projects limit 1);

insert into public.project_tags (project_id, tag)
select p.id, t.tag
from public.projects p
join (
  values
    ('Campus Eats Redesign', 'Mobile'),
    ('Campus Eats Redesign', 'B2C'),
    ('Campus Eats Redesign', 'UX Research'),
    ('FinTrack — Student Budget Tool', 'FinTech'),
    ('FinTrack — Student Budget Tool', 'Dashboard'),
    ('FinTrack — Student Budget Tool', 'B2C'),
    ('MiRide Carpooling Platform', 'Marketplace'),
    ('MiRide Carpooling Platform', 'Mobile'),
    ('MiRide Carpooling Platform', 'Transportation'),
    ('Study Group Matcher', 'EdTech'),
    ('Study Group Matcher', 'Algorithm'),
    ('Study Group Matcher', 'Web App')
) as t(title, tag)
  on p.title = t.title
where not exists (select 1 from public.project_tags limit 1);
