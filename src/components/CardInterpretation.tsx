"use client";

import type { TarotCard } from "@/data/tarot";

interface Props {
  card: TarotCard & { isReversed: boolean };
  position?: string;
}

export default function CardInterpretation({ card, position }: Props) {
  return (
    <div className="animate-fade-in-up rounded-2xl border border-muted-purple/15 bg-card-bg/50 p-6 backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-4">
        <span className="text-3xl">{card.symbol}</span>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-champagne-gold">
            {card.nameKo}
            <span className="ml-2 text-sm font-normal text-text-secondary">
              {card.name}
            </span>
          </h3>
          {position && (
            <span className="text-xs text-muted-purple">{position}</span>
          )}
        </div>
        {card.isReversed && (
          <span className="rounded-full bg-muted-purple/15 px-3 py-1 text-xs text-muted-purple">
            역방향
          </span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-text-primary/85">
        {card.isReversed ? card.reversed : card.upright}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {card.keywords.map((kw) => (
          <span
            key={kw}
            className="rounded-full border border-champagne-gold/15 px-3 py-1 text-xs text-champagne-gold/65"
          >
            #{kw}
          </span>
        ))}
      </div>
    </div>
  );
}
