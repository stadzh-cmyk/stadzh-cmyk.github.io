import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Award, BookOpen, CalendarDays, Clock, MapPin, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { Link, useSearch } from "wouter";
import { programs } from "@/data/content";
import { Eyebrow, Footer, Header, Rosette, btnGold, btnPrimary, openTelegram } from "@/components/layout";

const TRACKS = ["Все направления", "Базовые курсы", "МСФО", "ACCA (Rus)", "AI для финансов"] as const;
const FORMATS = [
  { id: "all", label: "Любой формат" },
  { id: "hybrid", label: "Очно + онлайн" },
  { id: "offline", label: "Офлайн, Душанбе" },
  { id: "online", label: "Онлайн (Zoom)" },
] as const;

export default function ProgramsPage() {
  const searchStr = useSearch();
  const initialTrack = useMemo(() => {
    const params = new URLSearchParams(searchStr);
    const t = params.get("track");
    return t && TRACKS.includes(t as (typeof TRACKS)[number]) ? t : "Все направления";
  }, [searchStr]);

  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<string>(initialTrack);
  const [format, setFormat] = useState<string>("all");

  useEffect(() => {
    setTrack(initialTrack);
  }, [initialTrack]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((p) => {
      if (track !== "Все направления" && p.track !== track) return false;
      if (format !== "all" && p.formatType !== format) return false;
      if (q) {
        const hay = [
          p.title,
          p.subtitle,
          p.desc,
          p.track,
          p.qualification,
          p.format,
          p.instructor.name,
          ...p.details,
          ...p.modules.flatMap((m) => [m.title, ...m.items]),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, track, format]);

  const hasFilters = query.trim() !== "" || track !== "Все направления" || format !== "all";

  const resetFilters = () => {
    setQuery("");
    setTrack("Все направления");
    setFormat("all");
  };

  return (
    <div className="min-h-[100dvh] bg-[#F7F7F8] text-[#1F1F23]">
      <Header />

      {/* Catalog hero header */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_80%_40%,#D4202C_0%,#9E131D_42%,#690B12_78%,#3E060A_100%)] text-white">
        <div className="pointer-events-none absolute -right-16 top-1/2 h-[360px] w-[360px] -translate-y-1/2 [mask-image:linear-gradient(105deg,transparent_0%,rgba(0,0,0,.45)_35%,rgba(0,0,0,.95)_85%)]">
          <Rosette className="h-full w-full opacity-[0.18]" color="#FFFFFF" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-16">
          <nav className="flex items-center gap-2 text-xs text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-white">Главная</Link>
            <span>/</span>
            <span className="text-white">Программы</span>
          </nav>
          <div className="mt-5">
            <Eyebrow light>Каталог программ</Eyebrow>
            <h1 className="mt-3 max-w-3xl font-display text-3xl leading-tight sm:text-5xl">
              Образовательные программы Finance Academy
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Подготовка к квалификациям ACCA (Rus) и DipIFR, продвинутые курсы по МСФО и практикум по AI для финансистов.
            </p>
          </div>
        </div>
      </section>

      {/* Main catalog grid: Sidebar + Wide course tiles */}
      <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[290px_1fr]">
          {/* Left Filter Sidebar */}
          <aside className="rounded-xl border border-[#A7A7AD]/30 bg-white p-6 lg:sticky lg:top-24" data-testid="sidebar-filters">
            <div className="flex items-center justify-between gap-2 border-b border-[#A7A7AD]/25 pb-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B0B0D]">
                <SlidersHorizontal className="h-4 w-4 text-[#D4202C]" />
                Параметры поиска
              </div>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4202C] hover:underline"
                  data-testid="button-reset-filters"
                >
                  <RotateCcw className="h-3 w-3" /> Сбросить
                </button>
              )}
            </div>

            {/* Search input */}
            <div className="mt-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#A7A7AD]">Поиск</label>
              <div className="relative mt-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7A7AD]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ДипИФР, IFRS 16, ACCA..."
                  data-testid="input-program-search"
                  className="w-full rounded-lg border border-[#A7A7AD]/40 bg-[#F7F7F8] py-2.5 pl-9 pr-3 text-sm text-[#0B0B0D] outline-none transition focus:border-[#D4202C] focus:bg-white focus:ring-2 focus:ring-[#D4202C]/15"
                />
              </div>
            </div>

            {/* Direction filter */}
            <div className="mt-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A7A7AD]">Направление</div>
              <div className="mt-2.5 space-y-1">
                {TRACKS.map((t) => {
                  const active = track === t;
                  const count = t === "Все направления" ? programs.length : programs.filter((p) => p.track === t).length;
                  return (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTrack(t)}
                      data-testid={`filter-track-${t}`}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        active
                          ? "bg-[#0B0B0D] font-semibold text-white"
                          : "text-[#1F1F23] hover:bg-[#F7F7F8]"
                      }`}
                    >
                      <span>{t}</span>
                      <span className={`text-xs tabular-nums ${active ? "text-[#F2B01E]" : "text-[#A7A7AD]"}`}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Format filter */}
            <div className="mt-6 border-t border-[#A7A7AD]/25 pt-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A7A7AD]">Формат обучения</div>
              <div className="mt-2.5 space-y-1.5">
                {FORMATS.map((f) => {
                  const active = format === f.id;
                  return (
                    <label
                      key={f.id}
                      className="flex cursor-pointer items-center gap-2.5 rounded-md py-1 text-sm text-[#1F1F23]"
                    >
                      <input
                        type="radio"
                        name="format"
                        checked={active}
                        onChange={() => setFormat(f.id)}
                        className="h-4 w-4 accent-[#D4202C]"
                        data-testid={`filter-format-${f.id}`}
                      />
                      <span className={active ? "font-semibold text-[#0B0B0D]" : ""}>{f.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Corporate CTA in sidebar */}
            <div className="mt-7 rounded-xl bg-[#0B0B0D] p-5 text-white">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B01E]">Для компаний</div>
              <p className="mt-2 text-sm font-semibold leading-snug">Нужна программа для всей финансовой команды?</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A7A7AD]">
                Адаптируем любой курс под отрасль, учётную политику и график сотрудников.
              </p>
              <button
                type="button"
                onClick={openTelegram}
                className={`${btnGold} mt-4 w-full justify-center py-2.5 text-xs`}
                data-testid="button-sidebar-corporate"
              >
                Обсудить корпоративный трек <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </aside>

          {/* Right Column: Wide Course Tiles */}
          <section aria-label="Список программ">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#1F1F23]/75" data-testid="text-programs-count">
                Найдено программ: <strong className="font-semibold text-[#0B0B0D]">{filtered.length}</strong> из {programs.length}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#D4202C] hover:underline"
                >
                  Показать все программы
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-xl border border-[#A7A7AD]/30 bg-white p-12 text-center">
                <BookOpen className="mx-auto h-10 w-10 text-[#A7A7AD]" />
                <h2 className="mt-4 font-display text-xl text-[#0B0B0D]">Программы по вашему запросу не найдены</h2>
                <p className="mt-2 text-sm text-[#1F1F23]/70">
                  Попробуйте изменить ключевые слова или сбросить фильтры в боковой панели.
                </p>
                <button type="button" onClick={resetFilters} className={`${btnPrimary} mt-6`}>
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((p) => (
                  <article
                    key={p.id}
                    data-testid={`tile-program-${p.id}`}
                    className="group rounded-xl border border-[#A7A7AD]/30 bg-white p-6 transition-colors duration-200 hover:border-[#F2B01E] sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#D4202C] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                          {p.track}
                        </span>
                        <span className="rounded-full bg-[#F2B01E]/20 px-3 py-1 text-[11px] font-semibold text-[#0B0B0D]">
                          {p.level}
                        </span>
                        <span className="text-xs text-[#A7A7AD]">{p.qualification}</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F1F23]/75">
                        <CalendarDays className="h-3.5 w-3.5 text-[#D4202C]" />
                        {p.start}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                      <div>
                        <Link href={`/programs/${p.id}`} className="block">
                          <h2 className="font-display text-xl leading-snug text-[#0B0B0D] transition-colors group-hover:text-[#D4202C] sm:text-2xl">
                            {p.title}
                          </h2>
                        </Link>
                        <p className="mt-2 text-sm leading-relaxed text-[#1F1F23]/75">{p.desc}</p>
                      </div>
                      <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-stretch">
                        <Link
                          href={`/programs/${p.id}`}
                          className={`${btnPrimary} justify-center`}
                          data-testid={`link-program-detail-${p.id}`}
                        >
                          Подробнее <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={openTelegram}
                          className="inline-flex items-center justify-center rounded-md border border-[#A7A7AD]/45 px-4 py-2.5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-white"
                          data-testid={`button-program-enroll-${p.id}`}
                        >
                          Записаться
                        </button>
                      </div>
                    </div>

                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#A7A7AD]/25 pt-4 text-xs sm:grid-cols-4">
                      <div className="flex items-start gap-2">
                        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4202C]" />
                        <div>
                          <dt className="text-[#A7A7AD]">Объём и срок</dt>
                          <dd className="mt-0.5 font-semibold text-[#0B0B0D]">
                            {p.volume} · {p.duration}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4202C]" />
                        <div>
                          <dt className="text-[#A7A7AD]">Формат</dt>
                          <dd className="mt-0.5 font-semibold text-[#0B0B0D]">{p.format}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4202C]" />
                        <div>
                          <dt className="text-[#A7A7AD]">Расписание</dt>
                          <dd className="mt-0.5 font-semibold text-[#0B0B0D]">{p.schedule}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4202C]" />
                        <div>
                          <dt className="text-[#A7A7AD]">Преподаватель</dt>
                          <dd className="mt-0.5 font-semibold text-[#0B0B0D]">{p.instructor.name}</dd>
                        </div>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
