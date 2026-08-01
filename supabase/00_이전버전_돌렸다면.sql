-- 앞서 7칸짜리 SQL을 이미 실행하셨을 때만 돌리세요.
-- 처음 만드는 거면 이 파일은 무시하고 01_fortunes.sql 만 실행하면 됩니다.
--
-- 하는 일: 모자란 칸(name, fortune)을 채우고, 옛 fortune_text 의 필수 제약을 풉니다.
-- 기존 데이터는 지우지 않습니다.

alter table public.fortunes add column if not exists name    text;
alter table public.fortunes add column if not exists fortune text;

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public'
      and table_name   = 'fortunes'
      and column_name  = 'fortune_text'
  ) then
    alter table public.fortunes alter column fortune_text drop not null;
  end if;
end $$;
