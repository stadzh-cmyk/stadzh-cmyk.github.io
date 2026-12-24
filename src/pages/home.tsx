import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  Cpu,
  Globe2,
  GraduationCap,
  Image as ImageIcon,
  Landmark,
  LineChart,
  MapPin,
  Quote,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "wouter";
import { programs, reviews, teachers } from "@/data/content";
import { partners } from "@/data/partners";
import {
  Eyebrow,
  Footer,
  Header,
  Reveal,
  Rosette,
  btnGhostLight,
  btnGold,
  btnLight,
  btnPrimary,
  openTelegram,
} from "@/components/layout";

const BASE = import.meta.env.BASE_URL;
const img = (p: string) => `${BASE}images/${p}`;

/* ---------- Programs single-card wide carousel ---------- */
function ProgramsCarousel() {
  const [idx, setIdx] = useState(0);
  const paused = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const count = programs.length;

  const goto = useCallback(
    (i: number) => {
      setIdx(((i % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) {
        setIdx((prev) => (prev + 1) % count);
      }
    }, 4500);
    return () => clearInterval(t);
  }, [count]);

  const navBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-[#A7A7AD]/45 bg-white text-[#1F1F23] transition-colors duration-200 hover:border-[#D4202C] hover:bg-[#D4202C] hover:text-white";

  return (
    <div
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      onTouchStart={(e) => {
        paused.current = true;
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        const end = e.changedTouches[0]?.clientX ?? null;
        if (start !== null && end !== null && Math.abs(start - end) > 40) {
          goto(start > end ? idx + 1 : idx - 1);
        }
        touchStartX.current = null;
        setTimeout(() => (paused.current = false), 2500);
      }}
    >
      <div className="overflow-hidden rounded-xl border border-[#A7A7AD]/30 bg-[#F7F7F8]">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {programs.map((p, i) => (
            <article
              key={p.id}
              data-testid={`card-program-${p.id}`}
              className="w-full shrink-0 p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#D4202C] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {p.track}
                  </span>
                  <span className="rounded-full bg-[#F2B01E]/20 px-2.5 py-1 text-[11px] font-semibold text-[#1F1F23]">
                    {p.level}
                  </span>
                </div>
                <span className="text-xs font-medium tabular-nums text-[#A7A7AD]">
                  {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>

              <Link href={`/programs/${p.id}`} className="mt-4 block">
                <h3 className="font-display text-xl leading-snug text-[#0B0B0D] transition-colors hover:text-[#D4202C] sm:text-2xl">
                  {p.title}
                </h3>
              </Link>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#1F1F23]/70">{p.desc}</p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#A7A7AD]/25 pt-4 text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-[#A7A7AD]">Квалификация</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B0B0D]">{p.qualification}</dd>
                </div>
                <div>
                  <dt className="text-[#A7A7AD]">Длительность</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B0B0D]">
                    {p.duration} · {p.volume}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#A7A7AD]">Формат</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B0B0D]">{p.format}</dd>
                </div>
                <div>
                  <dt className="text-[#A7A7AD]">Старт</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B0B0D]">{p.start}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-end border-t border-[#A7A7AD]/20 pt-4">
                <Link
                  href={`/programs/${p.id}`}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#D4202C] transition-colors hover:text-[#0B0B0D]"
                  data-testid={`button-program-more-${p.id}`}
                >
                  Подробнее <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => goto(idx - 1)}
          className={navBtn}
          data-testid="button-programs-prev"
          aria-label="Предыдущая программа"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => goto(idx + 1)}
          className={navBtn}
          data-testid="button-programs-next"
          aria-label="Следующая программа"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ---------- Reviews carousel ---------- */
function Reviews() {
  const [i, setI] = useState(0);
  const paused = useRef(false);
  const n = reviews.length;
  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) setI((x) => (x + 1) % n);
    }, 6000);
    return () => clearInterval(t);
  }, [n]);
  const r = reviews[i];
  const reviewBtn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-[#A7A7AD]/35 bg-transparent text-white transition-colors duration-200 hover:border-[#D4202C] hover:bg-[#D4202C] hover:text-white";
  return (
    <div
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      className="relative overflow-hidden rounded-2xl bg-[#0B0B0D] p-8 text-white sm:p-12"
    >
      <Rosette className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 opacity-[0.06]" color="#fff" />
      <div className="relative z-10">
        <Quote className="h-10 w-10 text-[#F2B01E]" />
        <div key={i} className="animate-in fade-in duration-500" data-testid={`card-review-${i}`}>
          <span className="mt-6 inline-block rounded-full border border-[#F2B01E]/40 bg-[#F2B01E]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F2B01E]">
            Программа: {r.program}
          </span>
          <blockquote className="mt-6 font-display text-2xl leading-snug sm:text-3xl">«{r.quote}»</blockquote>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4202C] text-sm font-bold text-white">
              {r.name
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </div>
            <div>
              <div className="font-semibold text-white">{r.name}</div>
              <div className="text-sm text-[#A7A7AD]">
                {r.role} · {r.company}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between">
          <div className="flex gap-2">
            {reviews.map((_, k) => (
              <button
                type="button"
                key={k}
                onClick={() => setI(k)}
                data-testid={`button-review-dot-${k}`}
                aria-label={`Отзыв ${k + 1}`}
                className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-[#F2B01E]" : "w-2 bg-[#A7A7AD]/40 hover:bg-[#A7A7AD]"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setI((prev) => (prev - 1 + n) % n)}
              className={reviewBtn}
              data-testid="button-review-prev"
              aria-label="Предыдущий отзыв"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setI((prev) => (prev + 1) % n)}
              className={reviewBtn}
              data-testid="button-review-next"
              aria-label="Следующий отзыв"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function Home() {
  return (
    <div id="top" className="min-h-[100dvh] bg-[#F7F7F8] text-[#1F1F23]">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_78%_45%,#D4202C_0%,#9E131D_42%,#690B12_78%,#3E060A_100%)] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,rgba(11,11,13,.42)_0%,rgba(212,32,44,.08)_50%,rgba(255,255,255,.04)_100%)]" />
        <div className="pointer-events-none absolute -right-12 top-1/2 h-[420px] w-[420px] -translate-y-1/2 sm:right-2 sm:h-[500px] sm:w-[500px] lg:right-[4%] lg:h-[560px] lg:w-[560px] [mask-image:linear-gradient(105deg,transparent_0%,rgba(0,0,0,.45)_32%,rgba(0,0,0,.95)_85%)]">
          <Rosette className="slowspin h-full w-full opacity-[0.22]" color="#FFFFFF" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
          <Reveal>
            <Eyebrow light>Финансовое образование</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-7 max-w-4xl font-display text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-[4.15rem]">
              Международные квалификационные программы<span className="text-white/85"></span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <ul className="mt-7 max-w-xl space-y-2 text-base leading-relaxed text-white/85 sm:text-lg">
              {[
                "ACCA (Rus) — Финансы и управление бизнесом",
                "DipIFR (Rus) — Диплом по международной финансовой отчётности",
                "А также другие краткосрочные профессиональные программы",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden className="shrink-0 text-white/60">-</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={300} className="mt-10 flex flex-wrap gap-3">
            <a href="#corporate" className={btnLight} data-testid="button-hero-team">
              Обсудить обучение команды <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="/programs" className={btnGhostLight} data-testid="link-hero-programs">
              Смотреть программы
            </Link>
          </Reveal>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="bg-[#0B0B0D] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-7 sm:grid-cols-3 lg:grid-cols-5 lg:px-8">
          {[
            [Globe2, "Международные квалификации"],
            [Briefcase, "Практическое обучение"],
            [Users, "Преподаватели-практики"],
            [Building2, "Онлайн и офлайн форматы"],
            [GraduationCap, "Корпоративные программы"],
          ].map(([Icon, t], k) => {
            const I = Icon as typeof Globe2;
            return (
              <div key={k} className="flex items-center gap-3 py-2">
                <I className="h-5 w-5 shrink-0 text-[#F2B01E]" />
                <span className="text-sm text-white/90">{t as string}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 01 */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <Eyebrow n="01">Для кого</Eyebrow>
          <h2 className="mt-4 font-display text-4xl text-[#0B0B0D] sm:text-5xl">Кому подходит Finance Academy</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_1fr_1fr]">
          {[
            {
              t: "Банкам и компаниям",
              d: ["Корпоративное обучение", "Программы под отраслевые задачи", "Оценка уровня финансовой команды"],
              cta: "Обсудить программу",
              dark: true,
            },
            {
              t: "Финансовым специалистам",
              d: ["DipIFR (Rus) ACCA", "ACCA (Rus)"],
              cta: "Выбрать программу",
              href: "/programs",
            },
            {
              t: "Начинающим специалистам",
              d: ["Основы бухгалтерского учета", "Финансовый учет 1", "Управленческий учет 1"],
              cta: "Начать с основ",
              href: "/programs",
            },
          ].map((c, k) => (
            <Reveal key={k} delay={k * 100}>
              <div
                className={`group flex h-full flex-col rounded-xl p-8 transition-colors duration-200 ${
                  c.dark
                    ? "bg-[#0B0B0D] text-white"
                    : "border border-[#A7A7AD]/30 bg-white hover:border-[#D4202C]/45"
                }`}
              >
                <h3 className={`font-display text-2xl ${c.dark ? "text-white" : "text-[#0B0B0D]"}`}>{c.t}</h3>
                <ul className="mt-6 space-y-2.5">
                  {c.d.map((x) => (
                    <li key={x} className={`flex gap-2 text-sm ${c.dark ? "text-[#A7A7AD]" : "text-[#1F1F23]/75"}`}>
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${c.dark ? "text-[#F2B01E]" : "text-[#D4202C]"}`} />
                      {x}
                    </li>
                  ))}
                </ul>
                {c.href ? (
                  <Link
                    href={c.href}
                    className="mt-auto flex items-center gap-2 pt-10 text-sm font-semibold text-[#D4202C] hover:text-[#0B0B0D]"
                    data-testid={`button-audience-${k}`}
                  >
                    {c.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={openTelegram}
                    className={`mt-auto flex items-center gap-2 pt-10 text-sm font-semibold ${
                      c.dark ? "text-[#F2B01E] hover:text-white" : "text-[#D4202C] hover:text-[#0B0B0D]"
                    }`}
                    data-testid={`button-audience-${k}`}
                  >
                    {c.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 02 */}
      <section className="bg-gradient-to-br from-[#8F121B] via-[#B81924] to-[#D4202C] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow n="02" light>Направления</Eyebrow>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl">Направления обучения</h2>
            </div>
            <p className="max-w-sm text-sm text-white/80">Выберите направление, чтобы посмотреть программы и форматы обучения.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Landmark, "Базовые курсы", "Старт в профессии", "Базовый уровень бухгалтерского учета"],
              [Globe2, "МСФО", "МСФО", "Продвинутые программы по международным стандартам финансовой отчетности"],
              [ShieldCheck, "ACCA (Rus)", "ACCA (Rus)", "Подготовка по программе ACCA (Rus) Финансы и управление бизнесом"],
              [Cpu, "AI для финансов", "AI для финансов", "Автоматизация анализа и отчётности."],
            ].map(([I, trackKey, t, d], k) => {
              const Icon = I as typeof Globe2;
              return (
                <Reveal key={k} delay={k * 80}>
                  <Link
                    href={`/programs?track=${encodeURIComponent(trackKey as string)}`}
                    className="group flex h-full flex-col rounded-xl bg-white p-7 text-[#1F1F23] transition-transform duration-300 hover:-translate-y-1"
                    data-testid={`link-direction-${k}`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F2B01E] text-[#0B0B0D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl text-[#0B0B0D]">{t as string}</h3>
                    <p className="mt-2 text-sm text-[#1F1F23]/70">{d as string}</p>
                    <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-[#D4202C]">
                      В каталог <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — ДЛЯ КОМПАНИЙ (centered, no picture) */}
      <section id="corporate" className="bg-[#0B0B0D] text-white">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center lg:px-8">
          <Reveal>
            <Eyebrow n="03" gold centered>Для компаний</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
              Обучение финансовых команд под задачи вашего бизнеса
            </h2>
            <ul className="mx-auto mt-10 grid max-w-2xl gap-x-8 gap-y-3.5 text-left sm:grid-cols-2">
              {[
                "Индивидуальный подбор программы",
                "Работа с профессиональными задачами компании",
                "Возможность обучения групп сотрудников",
                "Онлайн и офлайн форматы",
                "Отчёт о прогрессе команды для руководства",
                "Адаптация под отраслевые стандарты и регуляторику",
              ].map((x) => (
                <li key={x} className="flex items-start gap-3 text-sm text-[#A7A7AD]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2B01E]" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={openTelegram}
                className={btnGold}
                data-testid="button-corporate-request"
              >
                Оставить заявку <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 — ПОЧЕМУ FINANCE ACADEMY */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <Eyebrow n="04">Наш подход</Eyebrow>
          <h2 className="mt-4 font-display text-4xl text-[#0B0B0D] sm:text-5xl">Почему Finance Academy</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [Globe2, "Международные стандарты", "Программы обучения на основе актуальных МСФО (IFRS) и МСА (ISA)"],
            [Briefcase, "Практика с первого дня", "Каждое занятие — кейс из реальной финансовой функции."],
            [Cpu, "AI в образовательных программах", "Учим работать с инструментами, которые меняют профессию."],
            [Building2, "Корпоративный трек", "Программы под задачи и процессы конкретной компании."],
            [Users, "Онлайн + офлайн", "Гибкий формат для работающих специалистов."],
            [MapPin, "Преподаватели - эксперты", "Преподаватели-практики, имеющие международную квалификацию"],
          ].map(([I, t, d], k) => {
            const Icon = I as typeof Globe2;
            return (
              <div
                key={k}
                className="rounded-xl border border-[#A7A7AD]/30 bg-white p-7 transition-colors duration-200 hover:border-[#F2B01E]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B0B0D] text-[#F2B01E]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#0B0B0D]">{t as string}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1F1F23]/70">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 05 — АКТУАЛЬНЫЕ ПРОГРАММЫ */}
      <section id="programs" className="border-y border-[#A7A7AD]/25 bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[5fr_7fr] lg:px-8 lg:py-20">
          <Reveal>
            <Eyebrow n="05">Ближайшие старты</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[#0B0B0D] sm:text-4xl">
              Актуальные образовательные программы
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1F1F23]/70">
              Программы с ближайшими датами набора. Выберите направление или откройте полный каталог курсов.
            </p>
            <div className="mt-7">
              <Link href="/programs" className={btnPrimary} data-testid="button-view-catalog">
                Смотреть каталог <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="min-w-0">
            <ProgramsCarousel />
          </div>
        </div>
      </section>

      {/* 06 — ПРЕПОДАВАТЕЛИ */}
      <section className="bg-[#0B0B0D] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow n="06" gold>Команда академии</Eyebrow>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl">Преподаватели</h2>
            </div>
            <p className="max-w-sm text-sm text-[#A7A7AD]">
              Практики с международными квалификациями
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teachers.map((t, k) => (
              <Reveal key={t.name} delay={k * 90}>
                <article
                  className="group h-full overflow-hidden rounded-xl border border-[#1F1F23] bg-[#1F1F23] transition-colors duration-300 hover:border-[#F2B01E]"
                  data-testid={`card-teacher-${k}`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={img(t.img)}
                      alt={t.name}
                      className="aspect-square w-full object-cover object-top brightness-[0.92] transition-[filter] duration-300 group-hover:brightness-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#F2B01E] px-3 py-1 text-[11px] font-bold tracking-wider text-[#0B0B0D]">
                      {t.cred}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-white">{t.name}</h3>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F2B01E]">{t.spec}</div>
                    <p className="mt-3 text-sm leading-relaxed text-[#A7A7AD]">{t.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — РЕЗУЛЬТАТЫ И ОТЗЫВЫ + LOGO PLACEHOLDERS */}
      {/*
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <Eyebrow n="07">Опыт участников и компаний</Eyebrow>
          <h2 className="mt-4 font-display text-4xl text-[#0B0B0D] sm:text-5xl">Результаты и отзывы</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <Reviews />
          </Reveal>
          <Reveal delay={120} className="grid gap-4">
            {[
              ["94,3%", "выпускников применяют знания в первый месяц"],
              ["71%", "сдают экзамен ACCA с первой попытки"],
              ["2 700+", "специалистов прошли обучение с 2017 года"],
            ].map(([n, d]) => (
              <div key={n} className="flex flex-col justify-center rounded-xl border border-[#A7A7AD]/30 border-t-2 border-t-[#F2B01E] bg-white p-7">
                <div className="font-display text-4xl text-[#D4202C]">{n}</div>
                <p className="mt-1 text-sm text-[#1F1F23]/70">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Корпоративные партнёры</Eyebrow>
              <h3 className="mt-3 font-display text-3xl text-[#0B0B0D]">Нам доверяют компании</h3>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <div
                key={p.id}
                className="flex h-20 items-center justify-center"
                data-testid={`card-partner-${p.id}`}
                title={p.name}
              >
                {p.logoUrl ? (
                  <img
                    src={`${BASE}${p.logoUrl}`}
                    alt={p.name}
                    className="max-h-12 max-w-[140px] object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-16 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#A7A7AD]/50 px-3 text-[#A7A7AD]">
                    <ImageIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate text-xs font-medium">{p.short}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      */}
      {/* 08 */}
      {/*
      <section className="border-t border-[#A7A7AD]/25 bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <Eyebrow n="08">Знания</Eyebrow>
            <h2 className="mt-4 font-display text-4xl text-[#0B0B0D] sm:text-5xl">База знаний</h2>
            <p className="mt-5 max-w-md text-[#1F1F23]/75">
              Экспертные статьи, разборы стандартов, шаблоны и записи вебинаров — открытая библиотека для финансистов Таджикистана.
            </p>
            <button
              type="button"
              onClick={openTelegram}
              className={`${btnPrimary} mt-8`}
              data-testid="button-meros"
            >
              Перейти в «Мерос» <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
          <Reveal delay={150}>
            <div className="rounded-xl bg-[#0B0B0D] p-10 text-white">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F2B01E]">
                <BookOpen className="h-4 w-4 text-[#F2B01E]" />
                Библиотека академии
              </div>
              <div className="mt-6 font-display text-6xl text-white">Мерос</div>
              <p className="mt-2 text-sm text-[#A7A7AD]">«Наследие» — знания, которые остаются с командой.</p>
              <div className="mt-8 divide-y divide-[#1F1F23] border-t border-[#1F1F23]">
                {[
                  ["IFRS 16: аренда в отчётности банков", "Статья · 12 мин"],
                  ["Шаблон модели DCF для МСБ", "Шаблон · Excel"],
                  ["AI в закрытии месяца", "Вебинар · 48 мин"],
                ].map(([t, m]) => (
                  <div key={t} className="flex items-center justify-between py-4">
                    <span className="text-sm text-white">{t}</span>
                    <span className="text-xs text-[#A7A7AD]">{m}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-[#A7A7AD]">
                <LineChart className="h-4 w-4 text-[#F2B01E]" />
                214 материалов · обновляется еженедельно
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      */}
      {/* 07 */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#690B12] via-[#A81621] to-[#D4202C] text-white">
        <Rosette className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 opacity-[0.12]" color="#fff" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <Reveal>
            <Eyebrow n="07" light>Консультация</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
              Найдём программу, которая соответствует вашим профессиональным задачам
            </h2>
            <button type="button" onClick={openTelegram} className={`${btnLight} mt-9`} data-testid="button-consult">
              Запросить консультацию <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
