"use client";

import { useState, useRef, useEffect } from "react";
import { drawCards } from "@/data/tarot";
import type { TarotCard } from "@/data/tarot";
import CardInterpretation from "@/components/CardInterpretation";

type DrawnCard = TarotCard & { isReversed: boolean };

interface Message {
  role: "user" | "muse";
  content: string;
  card?: DrawnCard;
}

function generateReading(card: DrawnCard, question: string): string {
  const direction = card.isReversed ? "역방향" : "정방향";
  const interpretation = card.isReversed ? card.reversed : card.upright;
  const responses = [
    `${card.nameKo} 카드가 ${direction}으로 나왔네요.\n\n${interpretation}\n\n"${question}"에 대해 이 카드가 전하는 메시지는, ${card.keywords.join("과 ")}의 에너지를 의식하라는 것이에요. 지금 당신에게 필요한 건 잠시 멈추고 내면의 목소리에 귀 기울이는 시간입니다.`,
    `흥미로운 카드가 나왔어요. ${card.nameKo}(${direction})는 "${question}"이라는 질문에 대해 ${card.keywords[0]}의 관점에서 바라보라고 이야기하고 있어요.\n\n${interpretation}\n\n이 카드의 에너지를 받아들이고, 오늘 하루 "${card.affirmation}"이라는 말을 되새겨 보세요.`,
    `${card.nameKo}가 ${direction}으로 펼쳐졌군요.\n\n${interpretation}\n\n특히 "${question}"에 대한 답은, 지금 당신이 ${card.keywords.join(", ")}의 에너지 흐름 안에 있다는 것이에요. 서두르지 마세요. 답은 이미 당신 안에 있습니다.`,
  ];
  return responses[Math.floor(Math.random() * responses.length)];
}

export default function ReadingPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "muse",
      content:
        "안녕하세요, 미드나잇 뮤즈예요.\n\n마음속에 품고 있는 질문이나 고민을 자유롭게 이야기해 주세요.\n카드가 당신에게 보내는 메시지를 함께 읽어볼게요.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!question.trim()) return;

    const userMessage = question.trim();
    setQuestion("");

    const [drawnCard] = drawCards(1);
    const reading = generateReading(drawnCard, userMessage);

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
      { role: "muse", content: reading, card: drawnCard },
    ]);
  };

  return (
    <div className="flex h-screen flex-col px-12 py-12">
      {/* Header */}
      <div className="mb-6">
        <span className="text-xs font-medium tracking-widest text-champagne-gold/50">
          AI TAROT DOCENT
        </span>
        <h1 className="mt-2 font-[var(--font-serif-ko)] text-3xl font-bold text-text-primary">
          AI 타로 도슨트
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          공감하는 상담사와 함께하는 타로 리딩
        </p>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-6 overflow-y-auto pr-4 pb-4"
      >
        {messages.map((msg, i) => (
          <div key={i}>
            <div
              className={`animate-fade-in-up flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`rounded-2xl px-6 py-4 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "max-w-lg bg-muted-purple/20 text-text-primary"
                    : "max-w-2xl border border-muted-purple/10 bg-card-bg/40 text-text-primary/90"
                }`}
              >
                {msg.role === "muse" && (
                  <span className="mb-2 block text-xs text-champagne-gold/50">
                    🌙 Midnight Muse
                  </span>
                )}
                <p className="whitespace-pre-line">{msg.content}</p>
              </div>
            </div>
            {msg.card && (
              <div className="mt-3 max-w-2xl animate-fade-in-up">
                <CardInterpretation card={msg.card} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="고민이나 질문을 입력해 주세요..."
          className="flex-1 rounded-xl border border-muted-purple/25 bg-card-bg/50 px-6 py-3.5 text-sm text-text-primary placeholder:text-text-secondary/40 focus:border-champagne-gold/30 focus:outline-none"
        />
        <button
          onClick={handleSend}
          className="rounded-xl bg-champagne-gold/15 px-8 py-3.5 text-sm font-medium text-champagne-gold transition-colors hover:bg-champagne-gold/25"
        >
          물어보기
        </button>
      </div>
    </div>
  );
}
