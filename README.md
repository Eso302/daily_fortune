# 오늘의 수호배역

오늘 하루 당신을 지켜줄 배역 하나를 정해 주는 웹앱.
뮤지컬·연극·오페라·발레에서 배역을 골라, 그 인물의 목소리로 오늘을 일러줍니다.

운세를 예언이 아니라 **오늘 당신이 맡은 배역**으로 배정하는 구조.
그래서 결과가 점괘가 아니라 **연기 지시(direction)** 에 가깝습니다.

## 출력 3요소

| | |
|---|---|
| **배역** | 작품 · 인물 (+ 생년월일을 주면 캐스팅 이유) |
| **무대** | 그 인물이 선 공간 — 조명·재질·구조 |
| **소품** | 오늘 손에 쥘 것 하나 |

## 기능

- **AI 수호배역** — OpenRouter로 매번 새로 생성 (고정 목록이 아님)
- **무대 이미지** — AI가 쓴 '무대' 문장을 그대로 이미지 프롬프트로 써서 한 장 생성
- **캐스팅 기록** — 뽑을 때마다 Supabase `fortunes` 테이블에 쌓이고, "지금까지 N명" 표시
- **생년월일 캐스팅**(선택) — 배역을 고르는 데만 쓰고 **저장하지 않음**
- 랜덤 뽑기 — 대길·길·중길 + 행운의 아이템·색·귀인의 초성

## 기술

- Next.js 15 (App Router) · React 19
- Supabase (Postgres + RLS)
- OpenRouter — 텍스트 `anthropic/claude-opus-5` / 이미지 `google/gemini-2.5-flash-image`

## 디자인

| | |
|---|---|
| 웜 아이보리 | `#F2EDE3` — 바탕·이름판 |
| 잉크 블랙 | `#141416` — 활자 |
| 로얄블루 | `#2B4BC8` — **악센트 전용, 화면당 세 곳만** |
| 헤어라인 | `#CFC8B9` |

활자: 배역명 고운바탕 볼드 / 본문 노토산스 / 데이터 DM Mono.
로얄블루는 면적이 아니라 점으로 — 화면의 파란 것이 전부 '블루도트'로 읽히게.

## 환경변수 (`.env.local`)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
OPENROUTER_API_KEY=            # NEXT_PUBLIC_ 절대 금지 — 서버에서만 씀
OPENROUTER_MODEL=              # 선택
OPENROUTER_IMAGE_MODEL=        # 선택
```

`.env.local`은 `.gitignore`에 걸려 있어 커밋되지 않습니다.
배포처(Vercel)에는 같은 값을 별도로 넣고 **Redeploy** 해야 반영됩니다.

## 실행

```bash
npm install
npm run dev -- --turbopack
# http://localhost:3000
```

DB는 `supabase/01_fortunes.sql` 을 Supabase SQL Editor에 붙여넣어 한 번 실행.
