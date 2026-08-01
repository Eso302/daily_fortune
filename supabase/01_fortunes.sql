-- 캡스톤-03 · 오전 실습 ①
-- Supabase 대시보드 > SQL Editor > New query 에 붙여넣고 RUN

-- 1) 운세 기록 테이블 — 날짜 · 이름 · 운세 내용
create table if not exists public.fortunes (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),  -- 날짜 (자동으로 찍힘)
  name       text,                                -- 이름
  fortune    text                                 -- 운세 내용
);

-- 2) 행 보안 켜기 — 이걸 켜야 publishable key를 브라우저에 내놔도 안전하다
alter table public.fortunes enable row level security;

-- 3) 정책 — 로그인이 없는 사이트라 익명 사용자에게 저장·조회를 연다
drop policy if exists "누구나 저장" on public.fortunes;
create policy "누구나 저장"
  on public.fortunes for insert
  to anon, authenticated
  with check (true);

drop policy if exists "누구나 조회" on public.fortunes;
create policy "누구나 조회"
  on public.fortunes for select
  to anon, authenticated
  using (true);

-- 수정·삭제 정책은 만들지 않는다 → 아무도 고치거나 지울 수 없고, 기록만 쌓인다

-- 4) 최신순 조회가 빨라지도록
create index if not exists fortunes_created_at_idx
  on public.fortunes (created_at desc);
