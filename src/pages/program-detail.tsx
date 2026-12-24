import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Globe2,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
  Users,
} from "lucide-react";
import { Link, useRoute } from "wouter";
import { programs } from "@/data/content";
import { Eyebrow, Footer, Header, Rosette, btnGhostLight, btnLight, btnPrimary, openTelegram } from "@/components/layout";

const BASE = import.meta.env.BASE_URL;
const img = (p: string) => `${BASE}images/${p}`;

export default function ProgramDetailPage() {
  const [, params] = useRoute("/programs/:id");
  const program = programs.find((p) => p.id === params?.id);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({ "01": true, "02": true });

  if (!program) {
    return (
      <div className="min-h-[100dvh] bg-[#F7F7F8] text-[#1F1F23]">
        <Header />
        <main className="mx-auto max-w-3xl px-5 py-28 text-center">
          <Eyebrow centered>Программа не найдена</Eyebrow>
          <h1 className="mt-4 font-display text-4xl text-[#0B0B0D]">Такой программы нет в каталоге</h1>
          <p className="mt-3 text-sm text-[#1F1F23]/70">
            Возможно, ссылка устарела или курс был обновлён. Посмотрите актуальный список программ.
          </p>
          <Link href="/programs" className={`${btnPrimary} mt-8`}>
            <ArrowLeft className="h-4 w-4" /> Вернуться в каталог
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const allExpanded = program.modules.every((m) => openModules[m.num]);
  const toggleAllModules = () => {
    const next: Record<string, boolean> = {};
    program.modules.forEach((m) => {
      next[m.num] = !allExpanded;
    });
    setOpenModules(next);
  };

  const toggleModule = (num: string) => {
    setOpenModules((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const related = programs.filter((p) => p.id !== program.id).slice(0, 3);

  return (
    <div className="min-h-[100dvh] bg-[#F7F7F8] text-[#1F1F23]">
      <Header />

      {/* Crimson Hero Band */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_80%_40%,#D4202C_0%,#9E131D_42%,#690B12_78%,#3E060A_100%)] text-white">
        <div className="pointer-events-none absolute -right-12 top-1/2 h-[440px] w-[440px] -translate-y-1/2 [mask-image:linear-gradient(105deg,transparent_0%,rgba(0,0,0,.45)_35%,rgba(0,0,0,.95)_85%)]">
          <Rosette className="h-full w-full opacity-[0.18]" color="#FFFFFF" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-10 lg:px-8 lg:pb-16 lg:pt-14">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-white">Главная</Link>
            <span>/</span>
            <Link href="/programs" className="transition hover:text-white">Программы</Link>
            <span>/</span>
            <span className="text-white">{program.track}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D4202C]">
              {program.track}
            </span>
            <span className="rounded-full border border-white/30 px-3 py-1 text-[11px] font-semibold text-white">
              {program.qualification}
            </span>
            <span className="rounded-full border border-white/30 px-3 py-1 text-[11px] font-semibold text-white/85">
              {program.level}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-3xl leading-[1.1] sm:text-5xl">
            {program.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {program.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={openTelegram}
              className={btnLight}
              data-testid="button-course-enroll"
            >
              Записаться на курс <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={openTelegram}
              className={btnGhostLight}
              data-testid="button-course-corporate"
            >
              Запросить для команды
            </button>
          </div>

          {/* 5-column Key Specs Strip */}
          <dl className="mt-12 grid grid-cols-2 gap-4 rounded-xl border border-white/15 bg-[#0B0B0D]/45 p-5 backdrop-blur-sm sm:grid-cols-3 lg:grid-cols-5">
            {[
              { icon: Clock, label: "Объём", value: program.volume },
              { icon: CalendarDays, label: "Длительность", value: program.duration },
              { icon: MapPin, label: "Формат", value: program.format },
              { icon: BookOpen, label: "Расписание", value: program.schedule },
              { icon: Globe2, label: "Язык", value: program.language },
            ].map((spec) => {
              const Icon = spec.icon;
              return (
                <div key={spec.label}>
                  <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/70">
                    <Icon className="h-3.5 w-3.5 text-white/80" />
                    {spec.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold leading-snug text-white">{spec.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <main className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_340px]">
          {/* Left main column */}
          <div className="space-y-14">
            {/* 01 Description & Goal */}
            <section>
              <Eyebrow n="01">Описание и цель курса</Eyebrow>
              <h2 className="mt-3 font-display text-2xl text-[#0B0B0D] sm:text-3xl">О программе</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#1F1F23]/80">
                {program.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-[#A7A7AD]/30 border-l-4 border-l-[#F2B01E] bg-white p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D4202C]">Цель курса</div>
                <p className="mt-2 text-sm leading-relaxed text-[#1F1F23]/85">{program.goal}</p>
              </div>
            </section>

            {/* 02 Audience & Admission */}
            <section>
              <Eyebrow n="02">Целевая аудитория</Eyebrow>
              <h2 className="mt-3 font-display text-2xl text-[#0B0B0D] sm:text-3xl">Кому подойдёт этот курс</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {program.audience.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-xl border border-[#A7A7AD]/30 bg-white p-4">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B0B0D] text-[#F2B01E]">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-sm leading-relaxed text-[#1F1F23]/80">{item}</span>
                  </div>
                ))}
              </div>
              {program.admissionNote && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#F2B01E]/50 bg-[#F2B01E]/12 p-4 text-sm text-[#0B0B0D]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4202C]" />
                  <p>{program.admissionNote}</p>
                </div>
              )}
            </section>

            {/* 03 Outcomes */}
            <section>
              <Eyebrow n="03">Результаты обучения</Eyebrow>
              <h2 className="mt-3 font-display text-2xl text-[#0B0B0D] sm:text-3xl">По завершении курса участники смогут</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {program.outcomes.map((outcome, idx) => (
                  <div key={idx} className="rounded-xl border border-[#A7A7AD]/30 bg-white p-5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0B0B0D] text-xs font-bold text-[#F2B01E]">
                      {idx + 1}
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-[#1F1F23]/80">{outcome}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 Exam format & official ACCA sections */}
            {(program.examFormat || program.officialSections) && (
              <section>
                <Eyebrow n="04">Экзамен и стандарты</Eyebrow>
                <h2 className="mt-3 font-display text-2xl text-[#0B0B0D] sm:text-3xl">Формат экзамена и официальная программа</h2>
                {program.examFormat && (
                  <>
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        { label: "Продолжительность", value: program.examFormat.duration },
                        { label: "Вопросы", value: program.examFormat.structure },
                        { label: "Проходной балл", value: program.examFormat.passingScore },
                        { label: "Формат", value: program.examFormat.delivery },
                      ].map((item) => (
                        <div key={item.label} className="rounded-xl border border-[#1F1F23] bg-[#0B0B0D] p-4 text-white">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#F2B01E]">{item.label}</div>
                          <div className="mt-1.5 text-sm font-semibold leading-snug text-white">{item.value}</div>
                        </div>
                      ))}
                    </div>
                    {program.examFormat.note && (
                      <p className="mt-3 text-xs leading-relaxed text-[#1F1F23]/70">{program.examFormat.note}</p>
                    )}
                  </>
                )}

                {program.officialSections && (
                  <div className="mt-6 space-y-2.5">
                    {program.officialSections.map((sec) => (
                      <div
                        key={sec.code}
                        className="grid gap-3 rounded-xl border border-[#A7A7AD]/30 bg-white p-4 sm:grid-cols-[44px_1fr]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B0B0D] text-sm font-bold text-[#F2B01E]">
                          {sec.code}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#0B0B0D]">{sec.title}</h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#1F1F23]/70">{sec.topics}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 05 Syllabus / Course Modules */}
            <section>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Eyebrow n={program.examFormat || program.officialSections ? "05" : "04"}>Содержание курса</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl text-[#0B0B0D] sm:text-3xl">Программа и модули</h2>
                </div>
                <button
                  type="button"
                  onClick={toggleAllModules}
                  className="text-xs font-semibold text-[#D4202C] hover:underline"
                  data-testid="button-toggle-all-modules"
                >
                  {allExpanded ? "Свернуть все модули" : "Развернуть все модули"}
                </button>
              </div>
              <p className="mt-2 text-sm text-[#1F1F23]/65">
                {program.volume} · {program.schedule}
              </p>

              <div className="mt-6 space-y-3">
                {program.modules.map((mod) => {
                  const isOpen = !!openModules[mod.num];
                  return (
                    <div
                      key={mod.num}
                      className="overflow-hidden rounded-xl border border-[#A7A7AD]/30 bg-white"
                      data-testid={`module-${mod.num}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.num)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F7F7F8]"
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0B0B0D] text-xs font-bold text-[#F2B01E]">
                            {mod.num}
                          </span>
                          <div>
                            <div className="text-base font-semibold text-[#0B0B0D]">{mod.title}</div>
                            {mod.badge && (
                              <span className="mt-0.5 inline-block text-xs font-semibold text-[#D4202C]">{mod.badge}</span>
                            )}
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#A7A7AD] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#D4202C]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#A7A7AD]/25 bg-[#F7F7F8] px-5 py-4">
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {mod.items.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm text-[#1F1F23]/85">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4202C]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Why this course, methodology, materials */}
            <section>
              <Eyebrow n={program.examFormat || program.officialSections ? "06" : "05"}>Формат и методология</Eyebrow>
              <h2 className="mt-3 font-display text-2xl text-[#0B0B0D] sm:text-3xl">Почему этот курс</h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {program.highlights.map((h) => (
                  <div key={h.num} className="rounded-xl border border-[#A7A7AD]/30 border-t-2 border-t-[#F2B01E] bg-white p-5">
                    <div className="text-xs font-bold text-[#D4202C]">{h.num}</div>
                    <h3 className="mt-2 text-base font-semibold text-[#0B0B0D]">{h.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#1F1F23]/70">{h.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[#A7A7AD]/30 bg-white p-6">
                  <h3 className="text-base font-bold text-[#0B0B0D]">Методология обучения</h3>
                  <ul className="mt-4 space-y-2.5">
                    {program.methodology.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm text-[#1F1F23]/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4202C]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#A7A7AD]/30 bg-white p-6">
                  <h3 className="text-base font-bold text-[#0B0B0D]">Учебные материалы</h3>
                  <ul className="mt-4 space-y-2.5">
                    {program.materials.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm text-[#1F1F23]/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4202C]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-[#0B0B0D] p-6 text-white sm:p-7">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B01E]">Итоговый результат</div>
                <p className="mt-2 text-base leading-relaxed text-white/90">{program.finalResult}</p>
              </div>
            </section>

            {/* Instructor */}
            <section>
              <Eyebrow n={program.examFormat || program.officialSections ? "07" : "06"}>Преподаватель</Eyebrow>
              <div className="mt-5 rounded-xl border border-[#A7A7AD]/30 bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  {program.instructor.img ? (
                    <img
                      src={img(program.instructor.img)}
                      alt={program.instructor.name}
                      className="h-28 w-24 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#0B0B0D] text-2xl font-bold text-[#F2B01E]">
                      {program.instructor.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-2xl text-[#0B0B0D]">{program.instructor.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[#D4202C]">{program.instructor.role}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {program.instructor.credentials.map((cred) => (
                        <span
                          key={cred}
                          className="rounded-md bg-[#F2B01E]/20 px-2.5 py-1 text-xs font-semibold text-[#0B0B0D]"
                        >
                          {cred}
                        </span>
                      ))}
                    </div>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#1F1F23]/80">
                      {program.instructor.bio.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#A7A7AD]/30 border-t-2 border-t-[#F2B01E] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B0B0D]">
                <GraduationCap className="h-4 w-4 text-[#D4202C]" />
                Условия участия
              </div>
              <dl className="mt-5 divide-y divide-[#A7A7AD]/25 text-sm">
                {[
                  { k: "Старт / сессии", v: program.start },
                  { k: "Расписание", v: program.schedule },
                  { k: "Формат", v: program.format },
                  { k: "Группа", v: program.groupSize },
                  { k: "Стоимость", v: program.price },
                  { k: "Для команд", v: "Программа под задачи компании — по запросу" },
                ].map((row) => (
                  <div key={row.k} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs text-[#A7A7AD]">{row.k}</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B0B0D]">{row.v}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={openTelegram}
                className={`${btnPrimary} mt-6 w-full justify-center`}
                data-testid="button-sidebar-enroll"
              >
                Записаться на курс <ArrowRight className="h-4 w-4" />
              </button>

              {program.contacts && (
                <div className="mt-6 border-t border-[#A7A7AD]/25 pt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#A7A7AD]">
                    Прямые контакты по курсу
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-[#1F1F23]">
                    <li>
                      <a href={`tel:${program.contacts.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2 hover:text-[#D4202C]">
                        <Phone className="h-3.5 w-3.5 text-[#D4202C]" />
                        {program.contacts.phone}
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${program.contacts.email}`} className="flex items-center gap-2 hover:text-[#D4202C]">
                        <Mail className="h-3.5 w-3.5 text-[#D4202C]" />
                        {program.contacts.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={program.contacts.telegramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 hover:text-[#D4202C]"
                      >
                        <Send className="h-3.5 w-3.5 text-[#D4202C]" />
                        Telegram: {program.contacts.telegram}
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#A7A7AD]/30 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A7A7AD]">
                <Users className="h-3.5 w-3.5 text-[#D4202C]" />
                Другие программы
              </div>
              <div className="mt-4 space-y-3">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/programs/${rel.id}`}
                    className="block rounded-lg border border-[#A7A7AD]/25 p-3.5 transition-colors hover:border-[#F2B01E] hover:bg-[#F7F7F8]"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4202C]">{rel.track}</div>
                    <div className="mt-1 text-sm font-semibold leading-snug text-[#0B0B0D]">{rel.title}</div>
                    <div className="mt-1 text-xs text-[#A7A7AD]">{rel.duration} · {rel.format}</div>
                  </Link>
                ))}
              </div>
              <Link
                href="/programs"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4202C] hover:underline"
              >
                Все программы каталога <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
