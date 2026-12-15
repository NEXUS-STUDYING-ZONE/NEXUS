
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'timer-share', 'timer-share', true, 26214400,
  array['audio/mpeg','audio/mp3','audio/mp4','audio/x-m4a','audio/aac','audio/wav','audio/x-wav','audio/ogg','audio/webm','audio/flac','image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "timer-share upload" on storage.objects;
create policy "timer-share upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'timer-share');

drop policy if exists "timer-share delete own" on storage.objects;
create policy "timer-share delete own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'timer-share' and owner = auth.uid());
