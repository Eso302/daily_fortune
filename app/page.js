"use client";

import { useState, useEffect } from "react";
import "./globals.css";
import { saveFortune, countFortunes } from "../lib/supabase";

const FORTUNES = [
  { grade: "대길", text: "오늘 내린 작은 결정이 뜻밖의 문을 엽니다. 망설이지 말고 첫발을 내딛으세요." },
  { grade: "길", text: "미뤄뒀던 연락 하나가 좋은 소식으로 돌아옵니다. 먼저 손을 내밀어 보세요." },
  { grade: "중길", text: "서두르지 않아도 흐름이 당신 편입니다. 오늘은 속도보다 방향이 중요합니다." },
  { grade: "소길", text: "익숙한 길에서 새로운 아름다움을 발견하는 하루. 주변을 천천히 둘러보세요." },
  { grade: "길", text: "노력한 만큼 정확히 돌아옵니다. 오늘의 성실함이 내일의 신뢰가 됩니다." },
  { grade: "대길", text: "직감을 믿어도 좋은 날. 마음이 향하는 쪽에 답이 있습니다." },
  { grade: "중길", text: "작은 오해는 대화로 스르르 풀립니다. 먼저 웃어 보이면 하루가 부드러워집니다." },
  { grade: "소길", text: "쉼표가 필요한 하루. 잠깐 멈추는 것도 앞으로 나아가는 방법입니다." },
];

const LUCKY_ITEMS = [
  "따뜻한 차 한 잔",
  "손글씨 메모",
  "오래된 플레이리스트",
  "산책하기 좋은 신발",
  "작은 화분",
  "파란색 펜",
  "향초",
  "좋아하는 책 한 권",
];

const LUCKY_COLORS = [
  { name: "골드", hex: "#f5d78e" },
  { name: "딥블루", hex: "#3a6ea5" },
  { name: "포레스트그린", hex: "#4b8b6f" },
  { name: "코랄", hex: "#f08a76" },
  { name: "라벤더", hex: "#a99bd4" },
  { name: "테라코타", hex: "#c97b5a" },
];

// 귀인의 초성 — 오늘 당신을 도와줄 사람 이름의 첫 자음
const CHOSEONG = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];

function pickChoseong() {
  return `${pick(CHOSEONG)} ${pick(CHOSEONG)}`;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function Home() {
  const [flipped, setFlipped] = useState(false);
  const [result, setResult] = useState(null);
  const [count, setCount] = useState(null); // 지금까지 몇 명이 뽑았나
  const [dbError, setDbError] = useState(null);
  const [name, setName] = useState(""); // 뽑는 사람 이름 (비우면 익명)
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  const today = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  // 접속하면 지난 기록을 세어 온다 (조회)
  useEffect(() => {
    countFortunes()
      .then(setCount)
      .catch((e) => setDbError(e.message));
  }, []);

  function newFortune() {
    return {
      fortune: pick(FORTUNES),
      item: pick(LUCKY_ITEMS),
      color: pick(LUCKY_COLORS),
      benefactor: pickChoseong(),
    };
  }

  // 뽑은 운세를 DB에 한 줄 남긴다 (저장)
  // 날짜(created_at)는 Supabase가 알아서 찍는다 → 이름·운세만 보내면 됨
  async function record(r) {
    try {
      await saveFortune({
        name: name.trim() || "익명",
        fortune: `[${r.fortune.grade}] ${r.fortune.text}`,
      });
      setCount((c) => (c === null ? null : c + 1));
      setDbError(null);
    } catch (e) {
      setDbError(e.message); // 저장이 실패해도 운세는 그대로 보여준다
    }
  }

  const draw = () => {
    if (flipped) {
      // 다시 뽑기: 먼저 카드를 닫고, 새 운세로 다시 연다
      setFlipped(false);
      setTimeout(() => {
        const r = newFortune();
        setResult(r);
        setFlipped(true);
        record(r);
      }, 500);
      return;
    }
    const r = newFortune();
    setResult(r);
    setFlipped(true);
    record(r);
  };

  // ── 오후 실습 ② — AI가 운세를 새로 만든다 ──
  // 정해둔 문장 8개 중에서 고르는 게 아니라, 매번 새로 생성된다.
  async function drawAI() {
    setAiLoading(true);
    setAiError(null);
    setFlipped(false);
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

      // AI가 "[위키드 · 엘파바]\n운세..." 형태로 보내주므로 배역명만 떼어낸다
      const m = data.fortune.match(/^\[(.+?)\]\s*([\s\S]*)$/);
      const r = {
        fortune: { grade: m ? m[1] : "오늘의 배역", text: m ? m[2] : data.fortune },
        ai: true,
      };
      setResult(r);
      setFlipped(true);
      record(r); // 오전과 잇기 — AI 운세도 Supabase에 쌓인다 (강의안 19쪽)
    } catch (e) {
      setAiError(e.message);
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <main className="stage">
      <h1 className="title">오늘의 운세</h1>
      <p className="date">{today}</p>

      <input
        className="name-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="이름 (비워두면 익명)"
        maxLength={20}
      />

      <div className="card-wrap">
        <div className={`card ${flipped ? "flipped" : ""}`} onClick={draw}>
          <div className="face face-front">
            <div className="emblem">🔮</div>
            <div className="hint">카드를 눌러보세요</div>
          </div>
          <div className="face face-back">
            {result && (
              <>
                <div className={result.ai ? "role" : "grade"}>
                  {result.fortune.grade}
                </div>
                <p className="fortune-text">{result.fortune.text}</p>
                {!result.ai && (
                  <>
                    <div className="divider" />
                    <div className="lucky">
                      행운의 아이템
                      <b>{result.item}</b>
                    </div>
                    <div className="lucky">
                      행운의 색
                      <b>
                        {result.color.name}
                        <span
                          className="lucky-color-dot"
                          style={{ background: result.color.hex }}
                        />
                      </b>
                    </div>
                    <div className="lucky">
                      귀인의 초성
                      <b className="benefactor">{result.benefactor}</b>
                    </div>
                  </>
                )}
                {result.ai && <div className="ai-badge">AI가 방금 만든 운세</div>}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="btn-row">
        <button className="btn" onClick={draw}>
          {flipped ? "다시 뽑기" : "운세 뽑기"}
        </button>
        <button className="btn btn-ai" onClick={drawAI} disabled={aiLoading}>
          {aiLoading ? "AI가 쓰는 중…" : "AI 운세 뽑기"}
        </button>
      </div>

      {aiError && <p className="db-error">AI 오류 — {aiError}</p>}

      {count !== null && (
        <p className="counter">
          지금까지 <b>{count}</b>명이 뽑았어요
        </p>
      )}

      {dbError && <p className="db-error">DB 연동 오류 — {dbError}</p>}
    </main>
  );
}
