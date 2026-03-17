"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "타로 리딩", desc: "3카드 종합 리딩", icon: "🔮" },
  { href: "/daily", label: "데일리 리추얼", desc: "오늘의 에너지", icon: "☀️" },
  { href: "/spread", label: "맞춤 스프레드", desc: "주제별 상담", icon: "🃏" },
  { href: "/reading", label: "AI 도슨트", desc: "대화형 리딩", icon: "💬" },
  { href: "/journal", label: "타로 저널", desc: "기록과 리포트", icon: "📔" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-60 flex-col border-r border-muted-purple/15 bg-sidebar-bg">
      {/* Brand */}
      <Link href="/" className="flex items-center gap-3 px-6 py-6">
        <span className="text-2xl">🌙</span>
        <div>
          <h1 className="text-base font-bold tracking-tight text-champagne-gold">
            Midnight Muse
          </h1>
          <p className="text-[10px] text-text-secondary/60">나를 찾는 타로 리추얼</p>
        </div>
      </Link>

      <div className="mx-4 h-px bg-muted-purple/15" />

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all ${
                    isActive
                      ? "bg-champagne-gold/10 text-champagne-gold"
                      : "text-text-secondary hover:bg-muted-purple/10 hover:text-text-primary"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <p className="text-sm font-medium leading-tight">{item.label}</p>
                    <p className="text-[10px] leading-tight opacity-60">{item.desc}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-muted-purple/10 px-6 py-4">
        <p className="text-[10px] italic text-text-secondary/40">
          &ldquo;별빛 아래 펼쳐지는 당신만의 이야기&rdquo;
        </p>
      </div>
    </aside>
  );
}
