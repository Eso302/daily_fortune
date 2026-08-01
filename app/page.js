"use client";

import { useState, useEffect } from "react";
import "./globals.css";
import { saveFortune, countFortunes } from "../lib/supabase";

// AI가 보낸 "[작품 · 배역 — 캐스팅이유]" 를 조각낸다
function splitRole(raw) {
  const [head, ...noteParts] = raw.split("—");
  const note = noteParts.join("—").trim();
  const [work, role] = head.split("·").map((s) => s.trim());
  return { work: work || raw, role: role || "", note };
}

// 본문에서 '무대 —' / '소품 —' 을 떼어낸다
function splitBody(text) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const body = [];
  let set = "";
  let prop = "";
  for (const line of lines) {
    if (line.startsWith("무대")) set = line.replace(/^무대\s*[—-]\s*/, "");
    else if (line.startsWith("소품")) prop = line.replace(/^소품\s*[—-]\s*/, "");
    else body.push(line);
  }
  return { body, set, prop };
}

// 캐스팅 이름판 — 사진 자리 + 이름판 + 운세 캡션
function CastingFace({ result, today, name }) {
  const { work, role, note } = splitRole(result.fortune.grade);
  const { body, set, prop } = splitBody(result.fortune.text);

  return (
    <div className="board">
      <div className="board-head">
        <span className="dot" />
        <span>{today}</span>
      </div>

      {/* 사진 자리 — 그 배역의 무대를 한 장 생성해서 넣는다 */}
      <div className="board-photo">
        {result.image ? (
          <img src={result.image} alt={`${work} ${role} 무대`} />
        ) : (
          <span>{result.imaging ? "촬영 중" : "촬영 예정"}</span>
        )}
      </div>

      {/* 이름판 */}
      <div className="plate">
        {work && <div className="plate-work">{work}</div>}
        <div className="plate-role">{role || work}</div>
        {note && <div className="plate-note">{note}</div>}
      </div>

      {/* 운세는 캡션 — 사진과 이름판이 주인공 */}
      <div className="caption">
        {body.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>

      {(set || prop) && (
        <dl className="fields">
          {set && (
            <>
              <dt>무대</dt>
              <dd>{set}</dd>
            </>
          )}
          {prop && (
            <>
              <dt>소품</dt>
              <dd>{prop}</dd>
            </>
          )}
        </dl>
      )}

      <div className="board-foot">
        <span>{(name || "").trim() || "익명"}</span>
        <span>AI CAST</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [flipped, setFlipped] = useState(false);
  const [result, setResult] = useState(null);
  const [count, setCount] = useState(null); // 지금까지 몇 명이 뽑았나
  const [dbError, setDbError] = useState(null);
  const [name, setName] = useState(""); // 뽑는 사람 이름 (비우면 익명)
  const [birth, setBirth] = useState(""); // 생년월일 (선택) — DB에 저장하지 않음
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

  // 받은 배역을 DB에 한 줄 남긴다 (저장)
  // 날짜(created_at)는 Supabase가 알아서 찍는다 → 이름·배역만 보내면 됨
  async function record(r) {
    try {
      await saveFortune({
        name: name.trim() || "익명",
        fortune: `[${r.fortune.grade}] ${r.fortune.text}`,
      });
      setCount((c) => (c === null ? null : c + 1));
      setDbError(null);
    } catch (e) {
      setDbError(e.message); // 저장이 실패해도 배역은 그대로 보여준다
    }
  }

  // AI가 매번 새 배역을 캐스팅한다. 고정 목록에서 고르는 게 아니다.
  async function drawAI() {
    setAiLoading(true);
    setAiError(null);
    setFlipped(false);
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, birth }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

      // AI가 "[위키드 · 엘파바]\n운세..." 형태로 보내주므로 배역명만 떼어낸다
      const m = data.fortune.match(/^\[(.+?)\]\s*([\s\S]*)$/);
      const r = {
        fortune: { grade: m ? m[1] : "오늘의 배역", text: m ? m[2] : data.fortune },
        ai: true,
      };
      setResult({ ...r, imaging: true });
      setFlipped(true);
      record(r); // 오전과 잇기 — AI 운세도 Supabase에 쌓인다 (강의안 19쪽)

      // 그 배역의 무대를 한 장 생성한다. 실패해도 운세는 그대로 남는다.
      const { set } = splitBody(r.fortune.text);
      const { work, role } = splitRole(r.fortune.grade);
      if (set) {
        fetch("/api/image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stage: set, role: `${role} (${work})` }),
        })
          .then((res) => res.json())
          .then((d) =>
            setResult((prev) =>
              prev ? { ...prev, image: d.url || null, imaging: false } : prev
            )
          )
          .catch(() =>
            setResult((prev) => (prev ? { ...prev, imaging: false } : prev))
          );
      }
    } catch (e) {
      setAiError(e.message);
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <main className="stage">
      <h1 className="title">오늘의 수호배역</h1>
      <p className="date">{today}</p>

      <div className="input-row">
        <input
          className="name-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="이름 (비워두면 익명)"
          maxLength={20}
        />
        <input
          className="name-input birth-input"
          value={birth}
          onChange={(e) => setBirth(e.target.value)}
          placeholder="생년월일 (선택 · 예 1982-04-15)"
          maxLength={12}
        />
      </div>
      <p className="privacy-note">생년월일은 배역을 고르는 데만 쓰고 저장하지 않습니다</p>

      <div className="card-wrap">
        <div className={`card ${flipped ? "flipped" : ""}`} onClick={drawAI}>
          <div className="face face-front">
            <span className="dot dot-lg" />
            <div className="front-mark">오늘의 수호배역</div>
            <div className="hint">눌러서 오늘의 배역을 받으세요</div>
          </div>
          <div className="face face-back">
            {result && <CastingFace result={result} today={today} name={name} />}
          </div>
        </div>
      </div>

      <div className="btn-row">
        <button className="btn btn-ai" onClick={drawAI} disabled={aiLoading}>
          {aiLoading ? "캐스팅 중…" : flipped ? "다시 캐스팅" : "오늘의 수호배역 받기"}
        </button>
      </div>

      {aiError && <p className="db-error">캐스팅 오류 — {aiError}</p>}

      {count !== null && (
        <p className="counter">
          지금까지 <b>{count}</b>명이 배역을 받았어요
        </p>
      )}

      {dbError && <p className="db-error">DB 연동 오류 — {dbError}</p>}
    </main>
  );
}
