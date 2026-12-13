-- Shared focus timer: temporary storage for the host's own song and background image.
-- Run once in the Supabase SQL editor. Sessions themselves use Realtime Broadcast and need no tables.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'timer-share', 'timer-share', true, 26214400,
  array['audio/mpeg','audio/mp3','audio/mp4','audio/x-m4a','audio/aac','audio/wav','audio/x-wav','audio/ogg','audio/webm','audio/flac','image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Signed-in users may upload into the bucket.
drop policy if exists "timer-share upload" on storage.objects;
create policy "timer-share upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'timer-share');

-- A user may delete only what they uploaded (the host removes its files when the session ends).
drop policy if exists "timer-share delete own" on storage.objects;
create policy "timer-share delete own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'timer-share' and owner = auth.uid());
