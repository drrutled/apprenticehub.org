-- Optional: adds one friendly first discussion to the busiest trade boards so they don't look empty.
-- Run once in the Supabase SQL editor. Posts are written by the first moderator in the admins table.
-- Safe to re-run: a trade that already has this post is skipped.

insert into public.posts (user_id, trade, kind, category, title, body)
select a.user_id, t.trade, 'discussion', 'Starting out',
  'Introduce yourself: what brings you to ' || t.label || '?',
  'Welcome! Tell us a bit about yourself. Are you thinking about ' || t.label || ', already an apprentice, or working in the trade? ' ||
  E'\n\nNo question is too small. Everyone here started somewhere. Say hi below and ask whatever is on your mind.'
from (select user_id from public.admins limit 1) a
cross join (values
  ('electrician', 'electrical work'),
  ('plumbing', 'plumbing'),
  ('carpenter', 'carpentry'),
  ('welder', 'welding'),
  ('automotive-service-technician', 'automotive service'),
  ('heavy-duty-technician', 'heavy duty equipment repair'),
  ('cook', 'cooking'),
  ('hairstylist', 'hairstyling'),
  ('drywall-finisher-plasterer', 'drywall finishing and plastering')
) as t(trade, label)
where not exists (
  select 1 from public.posts p
  where p.trade = t.trade and p.title like 'Introduce yourself:%'
);
