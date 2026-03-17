"use client";

import { useState } from "react";
import { spreadTypes, drawCards, generateSynthesisReading } from "@/data/tarot";
import type { DrawnCard } from "@/data/tarot";
import TarotCard from "@/components/TarotCard";
import CardInterpretation from "@/components/CardInterpretation";

export default function SpreadPage() {
  const [selectedSpread, setSelectedSpread] = useState<string | null>(null);
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);

  const spread = spreadTypes.find((s) => s.id === selectedSpread);

  const handleSelectSpread = (id: string) => {
    const s = spreadTypes.find((s) => s.id === id)!;
    setSelectedSpread(id);
    setCards(drawCards(s.cardCount));
    setRevealedCount(0);
  };

  const handleReset = () => {
    setSelectedSpread(null);
    setCards([]);
    setRevealedCount(0);
  };

  return (
    <div className="min-h-screen px-12 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-xs font-medium tracking-widest text-champagne-gold/50">
          CUSTOM SPREADS
        </span>
        <h1 className="mt-2 font-[var(--font-serif-ko)] text-3xl font-bold text-text-primary">
          맞춤형 스프레드
        </h1>
      </div>

      {!selectedSpread ? (
        /* Spread Selection — card grid */
        <div>
          <p className="mb-6 text-sm text-text-secondary">
            궁금한 주제를 선택해 주세요
          </p>
          <div className="grid grid-cols-3 gap-4 max-w-3xl">
            {spreadTypes.map((s) => (
              <button
                key={s.id}
                onClick={() => handleSelectSpread(s.id)}
                className="group rounded-2xl border border-muted-purple/15 bg-card-bg/30 p-8 text-left transition-all hover:border-champagne-gold/30 hover:bg-card-bg/50 hover:shadow-lg hover:shadow-muted-purple/10"
              >
                <span className="mb-4 block text-4xl">{s.icon}</span>
                <p className="text-lg font-semibold text-text-primary group-hover:text-champagne-gold transition-colors">
                  {s.nameKo}
                </p>
                <p className="mt-1 text-xs text-text-secondary">{s.description}</p>
                <div className="mt-4 flex gap-1.5">
                  {s.positions.map((p) => (
                    <span
                      key={p}
                      className="rounded-full bg-muted-purple/10 px-2 py-0.5 text-[10px] text-muted-purple"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Spread Reading */
        <div>
          <div className="mb-8 flex items-center gap-4">
            <button
              onClick={handleReset}
              className="rounded-lg border border-muted-purple/15 px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-muted-purple/10 hover:text-text-primary"
            >
              ← 다른 스프레드
            </button>
            <span className="text-base text-champagne-gold/70">
              {spread?.icon} {spread?.nameKo}
            </span>
          </div>

          {/* Cards — wide */}
          <div className="mb-10 flex justify-start gap-8">
            {cards.map((card, i) => (
              <TarotCard
                key={card.id}
                card={card}
                index={i}
                size="lg"
                position={spread?.positions[i]}
                onClick={() =>
                  setRevealedCount((c) => Math.max(c, i + 1))
                }
              />
            ))}
          </div>

          {/* Interpretations — grid */}
          {revealedCount > 0 && (
            <div className="max-w-4xl space-y-4">
              <div className="h-px w-full bg-gradient-to-r from-champagne-gold/15 via-champagne-gold/25 to-transparent" />
              <h2 className="text-lg font-semibold text-champagne-gold/70">
                카드 해석
              </h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
                {cards.slice(0, revealedCount).map((card, i) => (
                  <CardInterpretation
                    key={card.id}
                    card={card}
                    position={spread?.positions[i]}
                  />
                ))}
              </div>

              {revealedCount === cards.length && spread && (
                <>
                  {/* Synthesis */}
                  <div className="mt-6 rounded-2xl border border-champagne-gold/15 bg-gradient-to-br from-card-bg/70 to-muted-purple/5 p-8">
                    <h3 className="mb-4 text-lg font-semibold text-champagne-gold">
                      종합 해석
                    </h3>
                    <div className="max-w-3xl whitespace-pre-line text-[15px] leading-8 text-text-primary/90">
                      {generateSynthesisReading(
                        cards,
                        [...spread.positions]
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <button
                      onClick={() => {
                        const entries = JSON.parse(
                          localStorage.getItem("tarot-journal") || "[]"
                        );
                        entries.push({
                          date: new Date().toISOString(),
                          type: spread?.nameKo,
                          cards: cards.map((c, i) => ({
                            name: c.nameKo,
                            cardId: c.id,
                            position: spread?.positions[i],
                            isReversed: c.isReversed,
                          })),
                        });
                        localStorage.setItem(
                          "tarot-journal",
                          JSON.stringify(entries)
                        );
                        alert("스프레드가 저널에 저장되었어요");
                      }}
                      className="rounded-xl border border-champagne-gold/25 px-8 py-3 text-sm font-medium text-champagne-gold transition-all hover:bg-champagne-gold/10"
                    >
                      저널에 저장하기
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
