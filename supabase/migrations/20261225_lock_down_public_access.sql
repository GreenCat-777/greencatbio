-- Closes what the public (anon) key and signed-in users could reach but shouldn't.
-- Run this whole file in the Supabase SQL editor. It's safe to run more than once.
-- The website's server uses the service role key, which none of this affects.

begin;

-- ── Vouches: emails and link tokens were readable by anyone ─────────────
-- Replace whatever policies exist with one: approved vouches can be read.
-- Adding, editing and deleting all go through the website's server.
do $$
declare p record;
begin
  for p in select policyname, tablename from pg_policies
           where schemaname = 'public' and tablename in ('vouches', 'comments')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

alter table public.vouches enable row level security;
revoke all on public.vouches from anon, authenticated;
grant select (id, name, body, user_confirmed, admin_approved, admin_note, created_at)
  on public.vouches to anon, authenticated;
create policy "approved vouches are public"
  on public.vouches for select to anon, authenticated
  using (admin_approved = true);

-- ── Profiles: reset tokens were readable by any signed-in user, and users
--    could mark themselves verified or change their pending email ─────────
revoke all on public.profiles from anon, authenticated;
grant select (id, username, avatar_url, verified, created_at) on public.profiles to authenticated;
grant insert (id, username, verified) on public.profiles to authenticated;
grant update (username, avatar_url) on public.profiles to authenticated;

drop policy if exists "users manage own profile" on public.profiles;
create policy "users manage own profile"
  on public.profiles for insert to authenticated
  with check (id = auth.uid() and verified = false);

drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile"
  on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- ── Messages: only verified users can write, only to GreenCat, and the only
--    thing they can change on a message they received is "read" ───────────
revoke all on public.messages from anon, authenticated;
grant select on public.messages to authenticated;
grant insert (sender_id, recipient_id, body) on public.messages to authenticated;
grant update (read_at) on public.messages to authenticated;

drop policy if exists "users send messages as self" on public.messages;
create policy "users send messages as self"
  on public.messages for insert to authenticated
  with check (
    sender_id = auth.uid()
    and recipient_id is null
    and char_length(body) between 1 and 2000
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.verified)
  );

drop policy if exists "users mark own inbox read" on public.messages;
create policy "users mark own inbox read"
  on public.messages for update to authenticated
  using (recipient_id = auth.uid()) with check (recipient_id = auth.uid());

-- ── Comments: guests can still post, but nobody can post as someone else's
--    account, and the length limits now apply outside the website too ─────
alter table public.comments enable row level security;
revoke all on public.comments from anon, authenticated;
grant select on public.comments to anon, authenticated;
grant insert (username, body, user_id) on public.comments to anon, authenticated;
create policy "comments are public"
  on public.comments for select to anon, authenticated
  using (true);
create policy "guests can comment"
  on public.comments for insert to anon, authenticated
  with check (
    user_id is null
    and char_length(btrim(username)) between 1 and 32
    and char_length(btrim(body)) between 1 and 500
  );
create policy "users comment as themselves"
  on public.comments for insert to authenticated
  with check (
    user_id = auth.uid()
    and username = (select p.username from public.profiles p where p.id = auth.uid())
    and char_length(btrim(body)) between 1 and 500
  );

-- ── Ko-fi wall: hide the optional email ─────────────────────────────────
revoke all on public.kofi_wall from anon, authenticated;
grant select (id, name, kofi_url, description, avatar_url, admin_approved, created_at)
  on public.kofi_wall to anon, authenticated;

-- ── Profile pictures: images only, 3 MB max ─────────────────────────────
update storage.buckets
  set file_size_limit = 3145728,
      allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']
  where id = 'avatars';

commit;
