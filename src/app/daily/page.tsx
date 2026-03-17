"use client";

import { useState } from "react";
import { drawDailyCard } from "@/data/tarot";
import TarotCard from "@/components/TarotCard";
import CardInterpretation from "@/components/CardInterpretation";

export default function DailyPage() {
  const [card] = useState(() => drawDailyCard());
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="min-h-screen px-12 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-xs font-medium tracking-widest text-champagne-gold/50">
          DAILY RITUAL
        </span>
        <h1 className="mt-2 font-[var(--font-serif-ko)] text-3xl font-bold text-text-primary">
          오늘의 리추얼
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          {new Date().toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long",
          })}
        </p>
      </div>

      <div className="grid grid-cols-[auto_1fr] gap-12">
        {/* Left: Card */}
        <div className="flex flex-col items-center gap-6">
          {!revealed && (
            <p className="text-sm text-text-secondary">
              카드를 클릭하여 오늘의 에너지를 확인해 보세요
            </p>
          )}
          <TarotCard
            card={card}
            size="lg"
            onClick={() => setRevealed(true)}
            showFront={revealed}
          />
        </div>

        {/* Right: Interpretation */}
        {revealed && (
          <div className="max-w-xl space-y-6 animate-fade-in-up">
            <CardInterpretation card={card} />

            {/* Affirmation */}
            <div className="rounded-2xl border border-champagne-gold/15 bg-gradient-to-br from-champagne-gold/5 to-transparent p-6">
              <span className="text-xs font-medium tracking-widest text-champagne-gold/50">
                TODAY&apos;S AFFIRMATION
              </span>
              <p className="mt-3 text-lg font-medium leading-relaxed text-champagne-gold/85">
                &ldquo;{card.affirmation}&rdquo;
              </p>
            </div>

            {/* Mood Selector */}
            <div className="rounded-2xl border border-muted-purple/15 bg-card-bg/30 p-6">
              <p className="mb-4 text-sm text-text-secondary">
                오늘의 기분은 어떤가요?
              </p>
              <div className="flex gap-4">
                {["😌", "😊", "🥲", "💪", "🌸"].map((emoji) => (
                  <button
                    key={emoji}
                    className="rounded-xl p-3 text-3xl transition-all hover:-translate-y-1 hover:bg-card-bg/60 active:scale-95"
                    onClick={() => {
                      const entries = JSON.parse(
                        localStorage.getItem("tarot-journal") || "[]"
                      );
                      entries.push({
                        date: new Date().toISOString(),
                        card: card.nameKo,
                        cardId: card.id,
                        mood: emoji,
                        isReversed: card.isReversed,
                      });
                      localStorage.setItem(
                        "tarot-journal",
                        JSON.stringify(entries)
                      );
                      alert("오늘의 기록이 저널에 저장되었어요");
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
