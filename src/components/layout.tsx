import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Menu, Send } from "lucide-react";
import { Link, useLocation } from "wouter";

/* All "request / enrol / consult" buttons open a Telegram chat with the academy. */
export const TELEGRAM_URL = "https://t.me/stajibaeva";
/* Official Telegram channel, shown in the footer with a QR code. */
export const TELEGRAM_CHANNEL_URL = "https://t.me/ifrs_jobs_tj";
export const openTelegram = () => {
  window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");
};

export const btnPrimary =
  "inline-flex items-center gap-2 rounded-md bg-[#D4202C] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#B31924]";
export const btnGold =
  "inline-flex items-center gap-2 rounded-md bg-[#F2B01E] px-5 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFD059]";
export const btnLight =
  "inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#F7F7F8]";
export const btnGhostLight =
  "inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10";

/* ---------- Brand emblem: exact Finance Academy rosette ---------- */
export function Rosette({ className = "", color = "#D4202C" }: { className?: string; color?: string }) {
  const maskId = useId();
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100" className={className} aria-hidden>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100">
          <g fill="#FFFFFF">
            <circle r="38" />
            <circle cx="0" cy="-40" r="8" />
            <circle cx="20" cy="-34.6" r="8" />
            <circle cx="34.6" cy="-20" r="8" />
            <circle cx="40" cy="0" r="8" />
            <circle cx="34.6" cy="20" r="8" />
            <circle cx="20" cy="34.6" r="8" />
            <circle cx="0" cy="40" r="8" />
            <circle cx="-20" cy="34.6" r="8" />
            <circle cx="-34.6" cy="20" r="8" />
            <circle cx="-40" cy="0" r="8" />
            <circle cx="-34.6" cy="-20" r="8" />
            <circle cx="-20" cy="-34.6" r="8" />
          </g>
          <circle r="27" fill="#000000" />
          <g fill="#FFFFFF">
            <ellipse cx="0" cy="-14" rx="6" ry="12" />
            <ellipse cx="0" cy="-14" rx="6" ry="12" transform="rotate(45)" />
            <ellipse cx="0" cy="-14" rx="6" ry="12" transform="rotate(90)" />
            <ellipse cx="0" cy="-14" rx="6" ry="12" transform="rotate(135)" />
            <ellipse cx="0" cy="-14" rx="6" ry="12" transform="rotate(180)" />
            <ellipse cx="0" cy="-14" rx="6" ry="12" transform="rotate(225)" />
            <ellipse cx="0" cy="-14" rx="6" ry="12" transform="rotate(270)" />
            <ellipse cx="0" cy="-14" rx="6" ry="12" transform="rotate(315)" />
          </g>
          <circle r="6" fill="#000000" />
        </mask>
      </defs>
      <rect x="-50" y="-50" width="100" height="100" fill={color} mask={`url(#${maskId})`} />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" data-testid="link-logo">
      <Rosette className="h-9 w-9" color={light ? "#FFFFFF" : "#D4202C"} />
      <span className={`leading-[1.08] text-[13px] font-bold tracking-tight ${light ? "text-white" : "text-[#0B0B0D]"}`}>
        Finance<br />Academy
      </span>
    </Link>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Eyebrow({
  n,
  children,
  light = false,
  gold = false,
  centered = false,
}: {
  n?: string;
  children: ReactNode;
  light?: boolean;
  gold?: boolean;
  centered?: boolean;
}) {
  const tone = gold ? "text-[#F2B01E]" : light ? "text-white/85" : "text-[#D4202C]";
  const lineTone = gold ? "bg-[#F2B01E]/70" : light ? "bg-white/55" : "bg-[#D4202C]/50";
  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] ${tone} ${
        centered ? "justify-center" : ""
      }`}
    >
      {n && <span>{n}</span>}
      <span className={`h-px w-8 ${lineTone}`} />
      <span>{children}</span>
    </div>
  );
}

export function Header() {
  // Language switch is hidden for now (see the commented-out block below).
  // const [lang, setLang] = useState("RU");
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob] = useState(false);
  const [location] = useLocation();
  const isPrograms = location.startsWith("/programs");

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 20);
    s();
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#A7A7AD]/25 transition-colors [transform:translateZ(0)] ${
        scrolled ? "bg-white/95 backdrop-blur-md" : "bg-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
        <div className="justify-self-start">
          <Logo />
        </div>
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href={location === "/" ? "#about" : "/#about"}
            className="text-sm font-medium text-[#1F1F23] transition-colors hover:text-[#D4202C]"
            data-testid="link-nav-about"
          >
            О нас
          </a>
          <Link
            href="/programs"
            className={`text-sm font-medium transition-colors hover:text-[#D4202C] ${
              isPrograms ? "font-semibold text-[#D4202C]" : "text-[#1F1F23]"
            }`}
            data-testid="link-nav-programs"
          >
            Программы
          </Link>
          <a
            href={location === "/" ? "#corporate" : "/#corporate"}
            className="text-sm font-medium text-[#1F1F23] transition-colors hover:text-[#D4202C]"
            data-testid="link-nav-corporate"
          >
            Для компаний
          </a>
        </nav>
        <div className="flex items-center gap-3 justify-self-end">
          {/* Language switch — hidden for now.
          <div className="hidden rounded-md border border-[#A7A7AD]/35 p-0.5 sm:flex">
            {["RU", "EN", "TJ"].map((l) => (
              <button
                type="button"
                key={l}
                onClick={() => setLang(l)}
                data-testid={`button-lang-${l}`}
                className={`rounded px-2 py-1 text-[11px] font-bold transition ${
                  lang === l ? "bg-[#0B0B0D] text-white" : "text-[#1F1F23]/65 hover:text-[#0B0B0D]"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          */}
          <button
            type="button"
            onClick={openTelegram}
            className="hidden rounded-md border border-[#D4202C] px-4 py-2 text-sm font-semibold text-[#D4202C] transition-colors hover:bg-[#D4202C] hover:text-white sm:block"
            data-testid="button-header-request"
          >
            Запросить программу
          </button>
          <button
            type="button"
            className="md:hidden text-[#0B0B0D]"
            onClick={() => setMob(!mob)}
            data-testid="button-mobile-menu"
            aria-label="Меню"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
      {mob && (
        <div className="border-t border-[#A7A7AD]/25 bg-white px-5 pb-5 md:hidden">
          <a
            href={location === "/" ? "#about" : "/#about"}
            onClick={() => setMob(false)}
            className="block py-3 text-base font-medium text-[#1F1F23]"
          >
            Об академии
          </a>
          <Link href="/programs" onClick={() => setMob(false)} className="block py-3 text-base font-medium text-[#D4202C]">
            Программы
          </Link>
          <a
            href={location === "/" ? "#corporate" : "/#corporate"}
            onClick={() => setMob(false)}
            className="block py-3 text-base font-medium text-[#1F1F23]"
          >
            Для компаний
          </a>
          <button
            type="button"
            onClick={() => {
              setMob(false);
              openTelegram();
            }}
            className={`${btnPrimary} mt-2 w-full justify-center`}
          >
            Запросить программу
          </button>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0B0B0D] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-[#A7A7AD]">Международное образование в сфере финансов</p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#F2B01E]">Навигация</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#A7A7AD]">
            <li><a href="/#about" className="transition hover:text-white">О нас</a></li>
            <li><Link href="/programs" className="transition hover:text-white">Программы</Link></li>
            <li><a href="/#corporate" className="transition hover:text-white">Для компаний</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#F2B01E]">Направления</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#A7A7AD]">
            {[
              ["Базовые курсы", "Базовые курсы"],
              ["МСФО", "МСФО"],
              ["ACCA (Rus)", "ACCA (Rus)"],
              ["AI в финансах", "AI для финансов"],
            ].map(([label, track]) => (
              <li key={label}>
                <Link href={`/programs?track=${encodeURIComponent(track)}`} className="transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#F2B01E]">Контакты</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#A7A7AD]">
            <li><a href="tel:+992111178008" className="transition hover:text-white">+992 111 17 80 08</a></li>
            <li><a href="mailto:saliha.tadzh@gmail.com" className="transition hover:text-white">saliha.tadzh@gmail.com</a></li>
            <li><a href="https://t.me/stajibaeva" target="_blank" rel="noreferrer" className="transition hover:text-white">Telegram: @stajibaeva</a></li>
          </ul>
        </div>
      </div>

      {/* Official Telegram channel */}
      <div className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-[#1F1F23] bg-[#141417]">
          <Rosette
            className="pointer-events-none absolute -right-20 top-1/2 hidden h-72 w-72 -translate-y-1/2 opacity-[0.05] sm:block"
            color="#FFFFFF"
          />
          <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F2B01E] text-[#0B0B0D]">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <div className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2B01E] sm:text-[11px] sm:tracking-[0.22em]">
                  Официальный Telegram-канал
                </div>
                <a
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 block font-display text-2xl text-white transition-colors hover:text-[#F2B01E]"
                  data-testid="link-footer-channel"
                >
                  @ifrs_jobs_tj
                </a>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A7A7AD]">
                  <span className="hidden sm:inline">Наведите камеру телефона на QR-код или откройте канал по ссылке.</span>
                  <span className="sm:hidden">Подписывайтесь на наш канал в Telegram.</span>
                </p>
                <a
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={`${btnGold} mt-5 w-full justify-center sm:w-auto`}
                  data-testid="button-footer-channel"
                >
                  Открыть канал <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden shrink-0 rounded-lg bg-white p-2.5 sm:block"
              aria-label="QR-код Telegram-канала @ifrs_jobs_tj"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/telegram-qr.png`}
                alt="QR-код Telegram-канала @ifrs_jobs_tj"
                width={136}
                height={136}
                className="h-[136px] w-[136px]"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#1F1F23]">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-6 text-xs text-[#A7A7AD] lg:px-8">
          <span>© 2026 Finance Academy Tajikistan</span>
          <span>Политика конфиденциальности</span>
        </div>
      </div>
    </footer>
  );
}
