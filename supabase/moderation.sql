-- Run once in the Supabase SQL editor AFTER deploying the moderate-submit edge function.
-- Members can no longer write posts, replies, display names or photos directly,
-- so everything must pass through automatic moderation.

drop policy if exists "posts insert own" on public.posts;
drop policy if exists "replies insert own" on public.replies;
drop policy if exists "own profile insert" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
drop policy if exists "photos upload own folder" on storage.objects;

-- Existing "posts update own or admin" policy stays for marking sold, removing and pinning,
-- but nobody can edit the text of a post after it was moderated.
revoke update on public.posts from authenticated, anon;
grant update (status, pinned) on public.posts to authenticated;
revoke update on public.profiles from authenticated, anon;
