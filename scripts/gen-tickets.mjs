// 오늘의 티켓 — 캐릭터 이미지 100장 생성 스크립트
//
// 사용법:
//   node scripts/gen-tickets.mjs            → 아직 없는 것만 전부
//   node scripts/gen-tickets.mjs 1 12       → 1~12번만 (테스트용)
//   node scripts/gen-tickets.mjs 1 12 --force  → 이미 있어도 다시 생성
//
// 필요: .env.local 에 OPENAI_API_KEY=sk-...
// 모델 바꾸기: .env.local 에 IMAGE_MODEL=gpt-image-2

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "tickets");
const PROMPTS = path.join(ROOT, "scripts", "prompts.json");

// ── .env.local 읽기 (외부 라이브러리 없이) ──
function loadEnv() {
  const f = path.join(ROOT, ".env.local");
  if (!fs.existsSync(f)) return;
  for (const line of fs.readFileSync(f, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m) process.env[m[1]] ??= m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnv();

const KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.IMAGE_MODEL || "gpt-image-1";
const SIZE = process.env.IMAGE_SIZE || "1024x1536"; // 세로 — 티켓 비율
const QUALITY = process.env.IMAGE_QUALITY || "medium"; // low | medium | high
const CONCURRENCY = Number(process.env.CONCURRENCY || 3);

if (!KEY) {
  console.error("\n✗ OPENAI_API_KEY 가 없습니다.");
  console.error("  프로젝트 폴더에 .env.local 파일을 만들고 아래 한 줄을 넣으세요:\n");
  console.error("  OPENAI_API_KEY=sk-여기에_키\n");
  process.exit(1);
}

const items = JSON.parse(fs.readFileSync(PROMPTS, "utf8"));
const [fromArg, toArg] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const force = process.argv.includes("--force");
const from = fromArg ? Number(fromArg) : 1;
const to = toArg ? Number(toArg) : 100;

fs.mkdirSync(OUT_DIR, { recursive: true });

const pad = (n) => String(n).padStart(3, "0");
const outPath = (id) => path.join(OUT_DIR, `${pad(id)}.png`);

const todo = items.filter(
  (it) => it.id >= from && it.id <= to && (force || !fs.existsSync(outPath(it.id)))
);

const skipped = items.filter(
  (it) => it.id >= from && it.id <= to && !force && fs.existsSync(outPath(it.id))
).length;

console.log(`\n모델 ${MODEL} · ${SIZE} · quality=${QUALITY} · 동시 ${CONCURRENCY}개`);
console.log(`대상 ${from}~${to}번 중 생성할 것 ${todo.length}장` + (skipped ? ` (이미 있어서 건너뜀 ${skipped}장)` : ""));
if (!todo.length) {
  console.log("생성할 것이 없습니다.\n");
  process.exit(0);
}

let done = 0;
let failed = [];

async function generate(item, attempt = 1) {
  try {
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        prompt: item.prompt,
        size: SIZE,
        quality: QUALITY,
        n: 1,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      // 429(한도) · 5xx(서버) 는 재시도
      if ((res.status === 429 || res.status >= 500) && attempt <= 4) {
        const wait = 2000 * attempt;
        console.log(`  · ${pad(item.id)} ${res.status} — ${wait / 1000}초 후 재시도 (${attempt}/4)`);
        await new Promise((r) => setTimeout(r, wait));
        return generate(item, attempt + 1);
      }
      throw new Error(`HTTP ${res.status} — ${body.slice(0, 300)}`);
    }

    const json = await res.json();
    const b64 = json?.data?.[0]?.b64_json;
    if (!b64) throw new Error("응답에 이미지가 없습니다: " + JSON.stringify(json).slice(0, 300));

    fs.writeFileSync(outPath(item.id), Buffer.from(b64, "base64"));
    done++;
    console.log(`  ✓ ${pad(item.id)}  ${item.work} — ${item.character}   (${done}/${todo.length})`);
  } catch (e) {
    failed.push({ id: item.id, work: item.work, character: item.character, error: String(e.message || e) });
    console.log(`  ✗ ${pad(item.id)}  ${item.work} — ${item.character}\n      ${String(e.message || e).slice(0, 200)}`);
  }
}

// 동시 실행 개수 제한
const queue = [...todo];
await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    while (queue.length) await generate(queue.shift());
  })
);

console.log(`\n완료 — 성공 ${done}장 / 실패 ${failed.length}장`);
if (failed.length) {
  fs.writeFileSync(path.join(ROOT, "scripts", "failed.json"), JSON.stringify(failed, null, 1));
  console.log("실패 목록: scripts/failed.json");
  console.log("같은 명령을 다시 돌리면 실패한 것만 재시도합니다 (성공한 건 건너뜁니다).");
}
console.log(`저장 위치: public/tickets/\n`);
