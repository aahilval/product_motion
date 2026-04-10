-- Submissions start as pending; admins set approval_status to approved (dashboard or admin user).

alter table public.projects add column if not exists approval_status text;

update public.projects
set approval_status = 'approved'
where approval_status is null;

alter table public.projects
  drop constraint if exists projects_approval_status_check;

alter table public.projects
  add constraint projects_approval_status_check
  check (approval_status in ('pending', 'approved', 'rejected'));

alter table public.projects
  alter column approval_status set default 'pending';

alter table public.projects
  alter column approval_status set not null;

drop policy if exists "projects_select_authenticated" on public.projects;
drop policy if exists "projects_insert_authenticated" on public.projects;

create policy "projects_select_approved_or_own"
  on public.projects for select
  to authenticated
  using (
    approval_status = 'approved'
    or created_by = auth.uid()
  );

create policy "projects_insert_pending_own"
  on public.projects for insert
  to authenticated
  with check (
    approval_status = 'pending'
    and created_by = auth.uid()
  );

drop policy if exists "projects_update_admin" on public.projects;

create policy "projects_update_admin"
  on public.projects for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );
