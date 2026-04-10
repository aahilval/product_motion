-- Correct company for Sanika (was seeded incorrectly in local/static data).
update public.alumni
set
  company = 'Datadog',
  role = 'Product Manager'
where name = 'Sanika Kothari';
