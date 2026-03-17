"use client";

import { useState, useEffect } from "react";
import type { TarotCard as TarotCardType } from "@/data/tarot";

interface Props {
  card: TarotCardType & { isReversed: boolean };
  index?: number;
  position?: string;
  showFront?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "h-48 w-32",
  md: "h-72 w-48",
  lg: "h-96 w-64",
};

export default function TarotCard({
  card,
  index = 0,
  position,
  showFront = false,
  onClick,
  size = "md",
}: Props) {
  const [revealed, setRevealed] = useState(showFront);

  useEffect(() => {
    if (showFront && !revealed) setRevealed(true);
  }, [showFront, revealed]);

  const handleClick = () => {
    if (!revealed) {
      setRevealed(true);
      if (navigator.vibrate) navigator.vibrate(50);
    }
    onClick?.();
  };

  return (
    <div
      className="flex flex-col items-center gap-3"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {position && (
        <span className="text-xs font-medium tracking-wider text-champagne-gold/70">
          {position}
        </span>
      )}
      <button
        onClick={handleClick}
        className={`relative ${sizeMap[size]} cursor-pointer rounded-2xl transition-all duration-500 ${
          revealed ? "" : "hover:-translate-y-2 hover:shadow-2xl hover:shadow-muted-purple/30"
        }`}
      >
        {!revealed ? (
          /* Card back */
          <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-champagne-gold/25 bg-gradient-to-br from-muted-purple/30 via-deep-navy to-muted-purple/20 shadow-xl shadow-muted-purple/15">
            <div className="mb-3 text-4xl opacity-50">🌙</div>
            <div className="h-px w-16 bg-champagne-gold/25" />
            <div className="mt-3 text-[10px] tracking-[0.25em] text-champagne-gold/35">
              MIDNIGHT MUSE
            </div>
            <div className="mt-4 flex gap-1.5">
              <div className="h-1 w-1 rounded-full bg-champagne-gold/20" />
              <div className="h-1 w-1 rounded-full bg-champagne-gold/30" />
              <div className="h-1 w-1 rounded-full bg-champagne-gold/20" />
            </div>
          </div>
        ) : (
          /* Card front */
          <div
            className={`animate-card-reveal flex h-full w-full flex-col items-center justify-between rounded-2xl border border-champagne-gold/35 bg-gradient-to-br from-card-bg via-card-bg to-deep-navy p-5 shadow-xl shadow-champagne-gold/10 ${
              card.isReversed ? "card-reversed" : ""
            }`}
          >
            <span className="text-[10px] font-medium tracking-[0.2em] text-champagne-gold/50">
              {card.isReversed ? "REVERSED" : "UPRIGHT"}
            </span>
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl">{card.symbol}</span>
              <span className="text-base font-bold text-champagne-gold">
                {card.nameKo}
              </span>
              <span className="text-[11px] tracking-wider text-text-secondary">
                {card.name}
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {card.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full bg-muted-purple/15 px-2.5 py-0.5 text-[10px] text-muted-purple"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </button>
    </div>
  );
}
