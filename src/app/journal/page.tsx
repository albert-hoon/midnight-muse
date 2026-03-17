"use client";

import { useState, useEffect } from "react";
import { majorArcana } from "@/data/tarot";

interface JournalEntry {
  date: string;
  card?: string;
  cardId?: number;
  mood?: string;
  isReversed?: boolean;
  type?: string;
  reading?: string;
  cards?: { name: string; cardId: number; position: string; isReversed: boolean }[];
}

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [view, setView] = useState<"list" | "report">("list");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tarot-journal") || "[]");
    setEntries(saved.reverse());
  }, []);

  const thisMonth = entries.filter((e) => {
    const d = new Date(e.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const cardFrequency: Record<string, number> = {};
  thisMonth.forEach((e) => {
    if (e.card) cardFrequency[e.card] = (cardFrequency[e.card] || 0) + 1;
    e.cards?.forEach((c) => {
      cardFrequency[c.name] = (cardFrequency[c.name] || 0) + 1;
    });
  });

  const topCards = Object.entries(cardFrequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const moodCounts: Record<string, number> = {};
  thisMonth.forEach((e) => {
    if (e.mood) moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1;
  });

  return (
    <div className="min-h-screen px-12 py-12">
      {/* Header */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <span className="text-xs font-medium tracking-widest text-champagne-gold/50">
            TAROT JOURNAL
          </span>
          <h1 className="mt-2 font-[var(--font-serif-ko)] text-3xl font-bold text-text-primary">
            타로 저널
          </h1>
        </div>
        {/* Tab */}
        <div className="flex gap-1 rounded-xl bg-card-bg/30 p-1">
          <button
            onClick={() => setView("list")}
            className={`rounded-lg px-5 py-2 text-sm transition-colors ${
              view === "list"
                ? "bg-champagne-gold/15 text-champagne-gold"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            기록
          </button>
          <button
            onClick={() => setView("report")}
            className={`rounded-lg px-5 py-2 text-sm transition-colors ${
              view === "report"
                ? "bg-champagne-gold/15 text-champagne-gold"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            마음 리포트
          </button>
        </div>
      </div>

      {view === "list" ? (
        entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24">
            <span className="mb-4 text-5xl">📔</span>
            <p className="text-base text-text-secondary">아직 기록이 없어요</p>
            <p className="mt-1 text-sm text-text-secondary/50">
              타로 리딩에서 기록을 시작해 보세요
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {entries.map((entry, i) => {
              const cardData =
                entry.cardId !== undefined
                  ? majorArcana.find((c) => c.id === entry.cardId)
                  : null;
              return (
                <div
                  key={i}
                  className="animate-fade-in-up rounded-2xl border border-muted-purple/12 bg-card-bg/30 p-5 transition-all hover:border-muted-purple/25 hover:bg-card-bg/45"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs text-text-secondary">
                      {new Date(entry.date).toLocaleDateString("ko-KR", {
                        month: "short",
                        day: "numeric",
                        weekday: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <div className="flex items-center gap-2">
                      {entry.mood && <span className="text-lg">{entry.mood}</span>}
                      {entry.type && (
                        <span className="rounded-full bg-muted-purple/15 px-2.5 py-0.5 text-[10px] text-muted-purple">
                          {entry.type}
                        </span>
                      )}
                    </div>
                  </div>

                  {entry.card && (
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{cardData?.symbol || "🃏"}</span>
                      <div>
                        <p className="text-sm font-medium text-text-primary">
                          {entry.card}
                          {entry.isReversed && (
                            <span className="ml-1 text-xs text-muted-purple">(역방향)</span>
                          )}
                        </p>
                        {cardData && (
                          <p className="text-xs text-text-secondary">
                            {cardData.keywords.join(" · ")}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {entry.cards && (
                    <div className="space-y-2">
                      {entry.cards.map((c, j) => {
                        const cd = majorArcana.find((m) => m.id === c.cardId);
                        return (
                          <div key={j} className="flex items-center gap-2">
                            <span>{cd?.symbol || "🃏"}</span>
                            <span className="text-xs text-champagne-gold/50">{c.position}:</span>
                            <span className="text-sm text-text-primary">
                              {c.name}
                              {c.isReversed && (
                                <span className="ml-1 text-xs text-muted-purple">↺</span>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Monthly Report */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 max-w-5xl">
          {/* Summary */}
          <div className="rounded-2xl border border-champagne-gold/15 bg-gradient-to-br from-champagne-gold/5 to-transparent p-6 lg:col-span-2">
            <h3 className="mb-1 text-lg font-semibold text-champagne-gold">
              {new Date().toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "long",
              })}{" "}
              마음 리포트
            </h3>
            <p className="text-sm text-text-secondary">
              총 {thisMonth.length}회의 리딩을 기록했어요
            </p>
          </div>

          {/* Top Cards */}
          <div className="rounded-2xl border border-muted-purple/12 bg-card-bg/30 p-6">
            <h4 className="mb-4 text-base font-semibold text-text-primary">
              자주 등장한 카드
            </h4>
            {topCards.length === 0 ? (
              <p className="text-sm text-text-secondary">이번 달 데이터가 없어요</p>
            ) : (
              <div className="space-y-3">
                {topCards.map(([name, count]) => {
                  const cd = majorArcana.find((c) => c.nameKo === name);
                  return (
                    <div key={name} className="flex items-center gap-3">
                      <span className="text-xl">{cd?.symbol || "🃏"}</span>
                      <span className="flex-1 text-sm text-text-primary">{name}</span>
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-deep-navy">
                          <div
                            className="h-full rounded-full bg-champagne-gold/45"
                            style={{
                              width: `${(count / Math.max(...topCards.map(([, c]) => c))) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="w-8 text-right text-xs text-text-secondary">
                          {count}회
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mood Summary */}
          <div className="rounded-2xl border border-muted-purple/12 bg-card-bg/30 p-6">
            <h4 className="mb-4 text-base font-semibold text-text-primary">
              감정 기록
            </h4>
            {Object.keys(moodCounts).length === 0 ? (
              <p className="text-sm text-text-secondary">이번 달 감정 기록이 없어요</p>
            ) : (
              <div className="flex flex-wrap gap-6">
                {Object.entries(moodCounts).map(([mood, count]) => (
                  <div key={mood} className="text-center">
                    <span className="text-3xl">{mood}</span>
                    <p className="mt-1 text-xs text-text-secondary">{count}회</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Insight */}
          {topCards.length > 0 && (
            <div className="rounded-2xl border border-muted-purple/15 bg-card-bg/20 p-6 lg:col-span-2">
              <h4 className="mb-3 text-base font-semibold text-champagne-gold/80">
                🔮 이번 달의 인사이트
              </h4>
              <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
                이번 달 가장 자주 만난 카드는{" "}
                <span className="font-medium text-champagne-gold">{topCards[0][0]}</span>
                이에요.{" "}
                {majorArcana.find((c) => c.nameKo === topCards[0][0])?.keywords.join(", ")}
                의 에너지가 당신의 이번 달을 관통하고 있네요. 이 흐름을 의식하며 다음 달을
                맞이해 보세요.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
