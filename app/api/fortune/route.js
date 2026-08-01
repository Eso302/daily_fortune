// 캡스톤-03 · 오후 실습 ② — OpenRouter로 AI 운세 생성
//
// 이 파일은 서버에서만 돈다. 팀 API Key가 브라우저로 나가지 않는다.
// (NEXT_PUBLIC_ 을 붙이면 브라우저에 노출된다 — 절대 금지)

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

// 모델은 .env.local 에서 바꿀 수 있다 — 코드는 한 줄도 안 고쳐도 된다
// (강의안 15쪽 "모델명만 바꾸면 교체 끝")
const MODEL = process.env.OPENROUTER_MODEL || "anthropic/claude-opus-5";

// 여기가 앱의 '기획'이다. 코드가 아니라 이 문장이 운세의 성격을 정한다. (강의안 18쪽)
const SYSTEM_PROMPT = `너는 오늘의 운세를 써 주는 사람이야.

규칙:
- 운세는 딱 세 줄. 다정한 반말로.
- 뻔한 덕담 말고, 위트 있게.
- 마지막 줄에 오늘의 행운 아이템을 하나 골라 줘.
- 등급(대길·길·중길·소길) 중 하나를 맨 앞에 [대길] 형태로 붙여 줘.
- 설명이나 인사말 없이 운세만 써.`;

export async function POST(request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "OPENROUTER_API_KEY 가 .env.local 에 없습니다. 팀 Key를 넣고 서버를 다시 켜세요." },
      { status: 500 }
    );
  }

  const { name } = await request.json().catch(() => ({}));
  const who = (name || "").trim() || "익명";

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
        { role: "user", content: `${who}의 오늘 운세를 써 줘.` },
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
