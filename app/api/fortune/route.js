// 캡스톤-03 · 오후 실습 ② — OpenRouter로 AI 운세 생성
//
// 이 파일은 서버에서만 돈다. 팀 API Key가 브라우저로 나가지 않는다.
// (NEXT_PUBLIC_ 을 붙이면 브라우저에 노출된다 — 절대 금지)

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

// 모델은 .env.local 에서 바꿀 수 있다 — 코드는 한 줄도 안 고쳐도 된다
// (강의안 15쪽 "모델명만 바꾸면 교체 끝")
const MODEL = process.env.OPENROUTER_MODEL || "anthropic/claude-opus-5";

// 여기가 앱의 '기획'이다. 코드가 아니라 이 문장이 운세의 성격을 정한다. (강의안 18쪽)
// 100개를 미리 써두는 대신, 매번 새 배역을 골라 새로 쓰게 한다.
const SYSTEM_PROMPT = `너는 오늘 하루 그 사람을 지켜줄 '수호배역'을 정해 주는 사람이야.
공연 배역의 목소리로 오늘을 일러 준다.
뮤지컬·연극·오페라를 통틀어 배역 하나를 골라, 그 인물의 처지와 말투로 쓴다.

형식은 정확히 이렇게:
[작품 · 배역]
(운세 세 줄)
무대 — (그 인물이 선 공간을 한 줄로)
소품 — (오늘 챙길 것 하나 + 짧은 이유)
EN — (작품명 · 배역명의 영문 표기. 예: The Cherry Orchard · Varya)

규칙:
- 첫 줄 대괄호 안에는 작품명과 배역명만. 예: [위키드 · 엘파바]
- 운세는 문장 세 개. 각각 줄바꿈. 한 문장 45자 이내. 한 문단으로 붙이지 말 것.
- 그 인물의 말투로, 다정한 반말.
- 뻔한 덕담 말고 위트 있게. 그 인물이 겪은 일과 오늘 하루를 겹쳐 놓을 것.
- '무대'는 조명·재질·구조가 보이게. 장소 이름만 대지 말 것. 한 문장.
- '소품'도 한 문장.
- 'EN'은 공식 영문 제목과 배역명. 없으면 통용되는 로마자 표기로.
- 매번 다른 배역을 고를 것. 유명한 주역만 고르지 말고 조역도 쓸 것.
- 생년월일이 주어지면, 그 사람에게 배역을 '캐스팅'한다는 태도로 고를 것.
  계절·숫자의 결을 인물의 기질과 겹쳐 보되, 점술처럼 계산하지 말고
  연출가가 배우를 보는 눈으로 정할 것.
  그때는 첫 줄 대괄호 안에 캐스팅 이유를 반 문장만 덧붙인다.
  예: [십이야 · 페스테 — 겨울에 태어난 광대]
- 설명이나 인사말 없이 위 형식만 출력.`;

export async function POST(request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "OPENROUTER_API_KEY 가 .env.local 에 없습니다. 팀 Key를 넣고 서버를 다시 켜세요." },
      { status: 500 }
    );
  }

  const { name, birth } = await request.json().catch(() => ({}));
  const who = (name || "").trim() || "익명";
  const born = (birth || "").trim();

  // 생년월일은 AI에 넘겨 배역을 고르는 데만 쓰고 버린다. DB에 저장하지 않는다.
  const ask = born
    ? `${who}(생년월일 ${born})에게 오늘의 배역을 캐스팅하고 운세를 써 줘.`
    : `${who}의 오늘 운세를 써 줘.`;

  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: ask },
      ],
    }),
  });

  if (!res.ok) {
    // 에러를 감추지 않는다 — 화면에 그대로 띄워서 원인을 볼 수 있게
    const detail = await res.text();
    return Response.json(
      { error: `OpenRouter ${res.status} — ${detail.slice(0, 300)}` },
      { status: 502 }
    );
  }

  const data = await res.json();
  const fortune = data?.choices?.[0]?.message?.content?.trim();

  if (!fortune) {
    return Response.json(
      { error: `응답에 운세가 없습니다: ${JSON.stringify(data).slice(0, 300)}` },
      { status: 502 }
    );
  }

  return Response.json({ fortune, model: MODEL });
}
