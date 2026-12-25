"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { AP_SUBJECTS, getDeliveryMode } from "@/lib/apSubjects";
import { EXAM_DATES } from "@/lib/examDates";
import { formatDay } from "@/lib/format";
import { REGISTRATION_DEADLINES, TELEGRAM_URL } from "@/lib/config";

const ROWS = 6;
const PAGE_MS = 7000;

const EXAMS = EXAM_DATES.flatMap((day) =>
  (["morning", "afternoon"] as const).flatMap((slot) =>
    day[slot].flatMap((name) => {
      const subject = AP_SUBJECTS.find((s) => s.name === name);
      return subject ? [{ iso: day.iso, weekday: day.weekday, time: slot === "morning" ? "08:00" : "12:00", subject }] : [];
    })
  )
);
const PAGES = Math.ceil(EXAMS.length / ROWS);

/** One split-flap tile: the old top folds down, then the new bottom folds into place. */
function Flap({ ch }: { ch: string }) {
  const [{ cur, old, n }, set] = useState({ cur: ch, old: ch, n: 0 });
  if (ch !== cur) set({ cur: ch, old: cur, n: n + 1 });
  return (
    <span className="flap">
      <span className="flap-half flap-top"><b>{cur}</b></span>
      <span className="flap-half flap-bot"><b>{cur}</b></span>
      {n > 0 && (
        <span key={n} className="flap-moving">
          <span className="flap-half flap-bot flap-old"><b>{old}</b></span>
          <span className="flap-half flap-top flap-fold"><b>{old}</b></span>
          <span className="flap-half flap-bot flap-land"><b>{cur}</b></span>
        </span>
      )}
    </span>
  );
}

function Flaps({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`flaps ${className}`} aria-hidden="true">
      {value.split("").map((c, i) => <Flap key={i} ch={c} />)}
    </span>
  );
}

function RegistrationCountdown({ t }: { t: Dictionary }) {
  const c = t.heroBoard;
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const standard = Date.parse(REGISTRATION_DEADLINES.standard);
  const late = Date.parse(REGISTRATION_DEADLINES.late);
  const isStandard = now !== null && now < standard;
  if (now !== null && now >= late) {
    return <p className="rounded-xl bg-slate-100 px-5 py-4 font-semibold text-slate-700">{c.closed}</p>;
  }

  const left = now === null ? null : Math.floor(((isStandard ? standard : late) - now) / 1000);
  const parts = left === null
    ? ["  ", "  ", "  ", "  "]
    : [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60].map((n) => String(n).padStart(2, "0"));
  const date = isStandard ? t.dates.standardDate : t.dates.lateDate;

  return (
    <div className="flex flex-col items-center">
      <p className="text-base font-semibold text-slate-700">{isStandard ? c.standardIn : c.lateIn}</p>
      <div className="mt-3 flex justify-center gap-2.5 sm:gap-4" role="timer" aria-label={`${c.deadline} ${date}`}>
        {parts.map((v, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <Flaps value={v} className="flaps-lg" />
            <span className="text-xs text-slate-500 sm:text-sm">{c.units[i]}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-600">{c.deadline} <strong className="font-semibold text-slate-900">{date}</strong></p>
    </div>
  );
}

function ExamBoard({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.heroBoard;
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const touchX = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused || held) return;
    const id = setTimeout(() => setPage((p) => (p + 1) % PAGES), PAGE_MS);
    return () => clearTimeout(id);
  }, [page, paused, held]);

  return (
    <div
      className="overflow-hidden rounded-2xl bg-brand-950 text-white shadow-xl shadow-brand-950/25"
      // Hold only for a real mouse or keyboard focus; a tap would never release it.
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) setPage((p) => (p + (dx < 0 ? 1 : PAGES - 1)) % PAGES);
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <h2 className="text-base font-bold sm:text-lg">{c.board}</h2>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? c.play : c.pause}
          className="-my-2 -mr-3 flex h-11 w-11 items-center justify-center rounded-lg text-brand-200 transition hover:bg-white/10 hover:text-white"
        >
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2.5v11l9-5.5z" : "M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"} />
          </svg>
        </button>
      </div>

      <ul>
        {Array.from({ length: ROWS }, (_, i) => {
          const exam = EXAMS[page * ROWS + i];
          const delay = { "--delay": `${i * 70}ms` } as CSSProperties;
          return (
            <li key={i} className="h-16 border-t border-white/10 sm:h-[4.25rem]" style={delay}>
              {exam && (
                <a
                  href={`/${locale}/subjects/${exam.subject.slug}/`}
                  className="flex h-full items-center gap-3 px-4 transition hover:bg-white/[0.07] focus-visible:bg-white/10 sm:gap-5 sm:px-6"
                >
                  <span className="sr-only">{`${t.dates.weekdays[exam.weekday]}, ${formatDay(exam.iso, locale)}, ${exam.time}: `}</span>
                  <Flaps value={exam.iso.slice(8)} />
                  <span key={`d${exam.iso}`} className="board-text w-9 text-xs leading-snug text-brand-200 sm:text-sm" aria-hidden="true">
                    {t.dates.weekdays[exam.weekday]}<br />{formatDay(exam.iso, locale).replace(/[\d\s-]/g, "")}
                  </span>
                  <span key={exam.subject.slug} className="board-text min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold leading-tight sm:text-base">{exam.subject.name.replace(/^AP /, "").replace(": Algebra-Based", "")}</span>
                    <span className="mt-0.5 hidden text-xs text-brand-200 sm:block">{t.subjectPage.deliveryLabels[getDeliveryMode(exam.subject.slug)]}</span>
                  </span>
                  <span key={`t${exam.time}${page}`} className="board-text text-[15px] font-semibold tabular-nums text-amber-300 sm:text-base" aria-hidden="true">{exam.time}</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-1.5 sm:px-6">
        <a href={`/${locale}/#subjects`} className="text-sm font-semibold text-brand-200 underline-offset-4 transition hover:text-white hover:underline">{c.all}</a>
        <div className="flex">
          {Array.from({ length: PAGES }, (_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              aria-label={`${c.page} ${n + 1}`}
              aria-current={n === page ? "true" : undefined}
              className="group flex h-11 w-8 items-center justify-center"
            >
              <span className={`h-2 rounded-full transition-all ${n === page ? "w-5 bg-amber-300" : "w-2 bg-white/30 group-hover:bg-white/60"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroBoard({ locale, t }: { locale: Locale; t: Dictionary }) {
  const rise = (ms: number) => ({ ["--rise-delay" as string]: `${ms}ms` });
  return (
    <section className="bg-brand-50">
      <style>{CSS}</style>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-8 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
        <div className="flex flex-col items-center text-center">
          <h1 className="hero-rise text-balance text-[2rem] leading-tight font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]" style={rise(0)}>
            {t.hero.title}
          </h1>
          <p className="hero-rise mt-4 max-w-xl text-pretty text-base sm:mt-5 sm:text-lg leading-relaxed text-slate-600" style={rise(80)}>{t.hero.subtitle}</p>
          <div className="hero-rise mt-6 sm:mt-8" style={rise(160)}><RegistrationCountdown t={t} /></div>
          <div className="hero-rise mt-6 flex w-full flex-col justify-center gap-3 sm:mt-8 sm:flex-row" style={rise(240)}>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-700">{t.hero.ctaRegister}</a>
            <a href={`/${locale}/#subjects`} className="rounded-xl border border-brand-200 bg-white px-6 py-3.5 font-semibold text-brand-800 transition hover:border-brand-400">{t.hero.ctaExplore}</a>
          </div>
        </div>
        <div className="hero-rise min-w-0" style={rise(200)}><ExamBoard locale={locale} t={t} /></div>
      </div>
    </section>
  );
}

const CSS = `
.flaps{display:inline-flex;gap:2px;--w:1.45rem;--h:2.1rem;--f:1.35rem}
.flaps-lg{gap:3px;--w:min(2.5rem,calc((100vw - 4.7rem)/8));--h:calc(var(--w)*1.42);--f:calc(var(--w)*.98)}
@media (min-width:640px){.flaps{--w:1.6rem;--h:2.3rem;--f:1.5rem}.flaps-lg{--w:3.1rem;--h:4.4rem;--f:3rem}}
.flap{position:relative;display:block;width:var(--w);height:var(--h);perspective:20rem}
.flap::after{content:"";position:absolute;inset:calc(50% - .5px) 0 auto;height:1px;background:#0e0722;z-index:3}
.flap-half{position:absolute;left:0;width:100%;height:50%;overflow:hidden;background:#3a2076;color:#fff}
.flap-half b{position:absolute;left:0;width:100%;height:var(--h);line-height:var(--h);font-size:var(--f);font-weight:700;text-align:center;font-variant-numeric:tabular-nums}
.flap-top{top:0;border-radius:.3rem .3rem 0 0}.flap-top b{top:0}
.flap-bot{bottom:0;border-radius:0 0 .3rem .3rem;background:#2f1a60}.flap-bot b{bottom:0}
.flap-fold,.flap-land{backface-visibility:hidden;z-index:2}
.flap-fold{transform-origin:bottom;animation:flapFold .22s ease-in var(--delay,0ms) both}
.flap-land{transform-origin:top;animation:flapLand .24s cubic-bezier(.2,.9,.3,1.2) calc(var(--delay,0ms) + .22s) both}
.flap-old{animation:flapHide 0s linear calc(var(--delay,0ms) + .46s) both}
.board-text{animation:boardText .35s ease-out calc(var(--delay,0ms) + .12s) both}
@keyframes flapFold{to{transform:rotateX(-90deg)}}
@keyframes flapLand{from{transform:rotateX(90deg)}to{transform:none}}
@keyframes flapHide{to{visibility:hidden}}
@keyframes boardText{from{opacity:0;transform:translateY(-.4rem)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.flap-moving{display:none}.board-text{animation:none}}
`;
