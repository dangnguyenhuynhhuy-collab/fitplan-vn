-- Mỗi dòng là một mục dữ liệu nhỏ của một người dùng, ví dụ "profile", "water/2027-01-01", "sessions/<id>".
-- Chia nhỏ như vậy để hai thiết bị ghi vào hai mục khác nhau thì không đè lên nhau.
create table public.app_entries (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  path text not null check (char_length(path) between 1 and 120),
  value jsonb check (octet_length(value::text) <= 100000), -- null nghĩa là mục đã bị xóa
  updated_at timestamptz not null,                          -- lúc người dùng sửa, theo giờ máy
  synced_at timestamptz not null default clock_timestamp(), -- lúc máy chủ nhận
  primary key (user_id, path)
);
create index app_entries_pull on public.app_entries (user_id, synced_at);

-- Bản sửa cũ hơn gửi lên muộn không được đè lên bản mới hơn.
create function public.app_entries_keep_newest() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := least(new.updated_at, clock_timestamp());
  if tg_op = 'UPDATE' and new.updated_at < old.updated_at then return null; end if;
  new.synced_at := clock_timestamp();
  return new;
end $$;
revoke execute on function public.app_entries_keep_newest() from public, anon, authenticated;

create trigger app_entries_keep_newest before insert or update on public.app_entries
  for each row execute function public.app_entries_keep_newest();

-- Mỗi người chỉ đọc và ghi được dữ liệu của chính mình.
alter table public.app_entries enable row level security;
revoke all on public.app_entries from anon, authenticated;
grant select, insert, update, delete on public.app_entries to authenticated;
create policy "chi chu du lieu" on public.app_entries for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
