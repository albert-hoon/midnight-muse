"use client";

import { useState, useCallback } from "react";
import { drawCards, generateSynthesisReading } from "@/data/tarot";
import type { DrawnCard } from "@/data/tarot";
import TarotCard from "@/components/TarotCard";

const positions = ["과거", "현재", "미래"];

type Phase = "intro" | "drawing" | "reveal" | "reading";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(
    new Set()
  );
  const [reading, setReading] = useState("");

  const handleStart = useCallback(() => {
    setCards(drawCards(3));
    setRevealedIndices(new Set());
    setReading("");
    setPhase("drawing");
  }, []);

  const handleReveal = useCallback(
    (index: number) => {
      setRevealedIndices((prev) => {
        const next = new Set(prev);
        next.add(index);
        if (next.size === 3) {
          const text = generateSynthesisReading(cards, positions);
          setReading(text);
          setTimeout(() => setPhase("reading"), 400);
        } else {
          setPhase("reveal");
        }
        return next;
      });
    },
    [cards]
  );

  const handleReset = useCallback(() => {
    setPhase("intro");
    setCards([]);
    setRevealedIndices(new Set());
    setReading("");
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      {/* ── Intro Phase ── */}
      {phase === "intro" && (
        <div className="flex min-h-screen flex-col items-center justify-center px-12">
          <div className="animate-float mb-6 text-6xl">🌙</div>
          <h2 className="mb-3 font-[var(--font-serif-ko)] text-4xl font-bold tracking-tight text-champagne-gold">
            타로 리딩
          </h2>
          <p className="mb-2 text-base text-text-secondary">
            세 장의 카드가 과거 · 현재 · 미래를 비춰줍니다
          </p>
          <p className="mb-10 text-sm text-text-secondary/50">
            마음을 가라앉히고, 궁금한 것을 떠올려 보세요
          </p>
          <button
            onClick={handleStart}
            className="animate-pulse-glow rounded-full bg-gradient-to-r from-champagne-gold to-champagne-gold/80 px-14 py-4 text-base font-semibold text-deep-navy transition-all hover:scale-105 active:scale-95"
          >
            카드 뽑기 시작
          </button>
        </div>
      )}

      {/* ── Drawing / Reveal Phase ── */}
      {(phase === "drawing" || phase === "reveal") && (
        <div className="flex min-h-screen flex-col items-center justify-center px-12">
          <p className="mb-10 text-base text-text-secondary">
            {revealedIndices.size === 0
              ? "카드를 클릭하여 하나씩 뒤집어 보세요"
              : revealedIndices.size < 3
                ? `${3 - revealedIndices.size}장 남았어요 — 다음 카드를 클릭해 주세요`
                : "모든 카드가 공개되었어요"}
          </p>

          {/* 3 Cards — wide layout */}
          <div className="mb-12 flex items-end justify-center gap-10">
            {cards.map((card, i) => (
              <div key={card.id} className="flex flex-col items-center gap-3">
                <span className="text-sm font-medium tracking-widest text-champagne-gold/50">
                  {positions[i]}
                </span>
                <TarotCard
                  card={card}
                  index={i}
                  size="lg"
                  showFront={revealedIndices.has(i)}
                  onClick={() => {
                    if (!revealedIndices.has(i)) handleReveal(i);
                  }}
                />
              </div>
            ))}
          </div>

          {/* Revealed summaries */}
          {revealedIndices.size > 0 && revealedIndices.size < 3 && (
            <div className="flex justify-center gap-4">
              {Array.from(revealedIndices)
                .sort()
                .map((idx) => {
                  const c = cards[idx];
                  return (
                    <div
                      key={c.id}
                      className="animate-fade-in-up flex items-center gap-3 rounded-xl border border-muted-purple/10 bg-card-bg/40 px-5 py-3"
                    >
                      <span className="text-xl">{c.symbol}</span>
                      <span className="text-sm font-medium text-text-primary">
                        {positions[idx]} — {c.nameKo}
                      </span>
                      <span className="text-xs text-muted-purple">
                        {c.isReversed ? "역방향" : "정방향"}
                      </span>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}

      {/* ── Reading Phase ── */}
      {phase === "reading" && (
        <div className="animate-fade-in px-12 py-12">
          {/* Top: Cards + Summary Side by Side */}
          <div className="mb-10 grid grid-cols-[auto_1fr] gap-12">
            {/* Left: Card strip */}
            <div className="flex gap-6">
              {cards.map((card, i) => (
                <div
                  key={card.id}
                  className="flex flex-col items-center gap-2"
                >
                  <span className="text-xs tracking-widest text-champagne-gold/45">
                    {positions[i]}
                  </span>
                  <TarotCard card={card} index={i} size="md" showFront />
                </div>
              ))}
            </div>

            {/* Right: Key info */}
            <div className="flex flex-col justify-center">
              <h2 className="mb-4 font-[var(--font-serif-ko)] text-2xl font-bold text-champagne-gold">
                종합 리딩 결과
              </h2>
              <div className="mb-6 flex gap-3">
                {cards.map((c, i) => (
                  <div
                    key={c.id}
                    className="flex items-center gap-2 rounded-lg border border-muted-purple/15 bg-card-bg/30 px-4 py-2"
                  >
                    <span className="text-lg">{c.symbol}</span>
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        {c.nameKo}
                      </p>
                      <p className="text-[10px] text-muted-purple">
                        {positions[i]} · {c.isReversed ? "역방향" : "정방향"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {cards
                  .flatMap((c) => c.keywords)
                  .filter((kw, i, a) => a.indexOf(kw) === i)
                  .map((kw) => (
                    <span
                      key={kw}
                      className="rounded-full border border-champagne-gold/15 px-3 py-1 text-xs text-champagne-gold/60"
                    >
                      #{kw}
                    </span>
                  ))}
              </div>
            </div>
          </div>

          {/* Reading text */}
          <div className="rounded-2xl border border-champagne-gold/15 bg-gradient-to-br from-card-bg/70 to-muted-purple/5 p-8">
            <div className="max-w-3xl whitespace-pre-line text-[15px] leading-8 text-text-primary/90">
              {reading}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => {
                const entries = JSON.parse(
                  localStorage.getItem("tarot-journal") || "[]"
                );
                entries.push({
                  date: new Date().toISOString(),
                  type: "3카드 리딩",
                  cards: cards.map((c, i) => ({
                    name: c.nameKo,
                    cardId: c.id,
                    position: positions[i],
                    isReversed: c.isReversed,
                  })),
                  reading,
                });
                localStorage.setItem(
                  "tarot-journal",
                  JSON.stringify(entries)
                );
                alert("리딩 결과가 저널에 저장되었어요");
              }}
              className="rounded-xl border border-champagne-gold/25 px-8 py-3 text-sm font-medium text-champagne-gold transition-all hover:bg-champagne-gold/10"
            >
              저널에 저장
            </button>
            <button
              onClick={handleReset}
              className="rounded-xl border border-muted-purple/20 px-8 py-3 text-sm text-text-secondary transition-all hover:bg-muted-purple/10"
            >
              다시 뽑기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
