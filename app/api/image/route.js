// 오늘의 수호 배역 — 무대 이미지 한 장 생성
//
// AI가 쓴 '무대 —' 문장이 그대로 이미지 프롬프트가 된다.
// 서버에서만 돈다. Key는 브라우저로 나가지 않는다.

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

// 나노바나나 계열. 바꾸려면 이 한 줄만.
//   google/gemini-2.5-flash-image   ← 싸고 빠름 (기본값)
//   google/gemini-3.1-flash-image
//   google/gemini-3-pro-image       ← 고품질·비쌈
const MODEL = process.env.OPENROUTER_IMAGE_MODEL || "google/gemini-2.5-flash-image";

// 미감 고정 블록 — 매번 동일하게 붙여서 톤을 통일한다
// (미드저니 --sref 대신 쓰는 방식. 이미지가이드.md 2항의 문장을 옮김)
const LOOK = [
  "muted desaturated color film, kodak portra pushed grain",
  "real theatre stage space, full-scale life-size set (not a miniature)",
  "the figure is half-hidden — seen from behind, three-quarter back, or lost in shadow",
  "stage lighting only, no studio lighting",
  "no text, no letters, no watermark",
].join(", ");

export async function POST(request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "OPENROUTER_API_KEY 가 없습니다." }, { status: 500 });
  }

  const { stage, role } = await request.json().catch(() => ({}));
  if (!stage) {
    return Response.json({ error: "무대 묘사가 없습니다." }, { status: 400 });
  }

  const prompt = `A theatre stage photograph. ${stage}${
    role ? ` The figure on stage is ${role}.` : ""
  } ${LOOK}. Vertical 4:5 composition.`;

  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      modalities: ["image", "text"],
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    return Response.json(
      { error: `OpenRouter ${res.status} — ${detail.slice(0, 300)}` },
      { status: 502 }
    );
  }

  const data = await res.json();
  const msg = data?.choices?.[0]?.message;

  // 응답 모양이 모델마다 조금씩 다르다 — 알려진 자리를 차례로 본다
  const url =
    msg?.images?.[0]?.image_url?.url ||
    msg?.images?.[0]?.url ||
    (Array.isArray(msg?.content)
      ? msg.content.find((c) => c?.type === "image_url")?.image_url?.url
      : null);

  if (!url) {
    return Response.json(
      { error: `이미지를 못 찾았습니다: ${JSON.stringify(data).slice(0, 400)}` },
      { status: 502 }
    );
  }

  return Response.json({ url, model: MODEL });
}
