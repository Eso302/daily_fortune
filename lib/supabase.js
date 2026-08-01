import { createClient } from "@supabase/supabase-js";

// .env.local 에서 읽어옴 (NEXT_PUBLIC_ 이라 브라우저에서도 보임 — publishable key라 괜찮음)
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(url, key);

// 운세 한 줄 저장
export async function saveFortune(row) {
  const { data, error } = await supabase.from("fortunes").insert(row).select();
  if (error) throw error;
  return data?.[0];
}

// 지금까지 몇 명이 뽑았나
export async function countFortunes() {
  const { count, error } = await supabase
    .from("fortunes")
    .select("*", { count: "exact", head: true });
  if (error) throw error;
  return count ?? 0;
}

// 최근 뽑은 기록 몇 개
export async function recentFortunes(limit = 5) {
  const { data, error } = await supabase
    .from("fortunes")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}
