"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { SectionHead } from "@/components/section-head";
import { ORANGE, PURPLE } from "@/lib/constants";

function ProcessVisual({ title, accent }: { title: string; accent: string }) {
  const ink = "#15171b";
  const draw = {
    initial: { pathLength: 0, opacity: 0.25 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 0.8, ease: "easeInOut" as const },
  };

  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" role="img" aria-label={title}>
      <rect x="8" y="8" width="304" height="204" rx="18" fill="#f7f7f8" />
      {(title === "Заявка и обследование" || title === "Заявка") && (
        <>
          <motion.path d="M48 58 H150 V150 H48 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M66 84 H132 M66 108 H120" stroke={accent} strokeWidth="3" {...draw} />
          <motion.path d="M186 150 V78 L230 48 L274 78 V150 Z" stroke={accent} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M214 150 V112 H246 V150" stroke={ink} strokeWidth="3" fill="none" {...draw} />
        </>
      )}
      {(title === "Проект и смета" || title === "Решение" || title === "Встречное предложение") && (
        <>
          <motion.path d="M46 42 H168 V178 H46 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M64 70 H150 M64 94 H138 M64 118 H146" stroke={accent} strokeWidth="3" {...draw} />
          <motion.path d="M196 70 H274 V150 H196 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M212 96 H258 M212 118 H246" stroke={accent} strokeWidth="3" {...draw} />
          <motion.path d="M214 168 L232 186 L270 140" stroke={accent} strokeWidth="4" fill="none" {...draw} />
        </>
      )}
      {(title === "Монтаж и наладка" || title === "Выезд на объект" || title === "Анализ") && (
        <>
          <motion.path d="M58 48 H168 V176 H58 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M78 74 H148 V118 H78 Z" stroke={accent} strokeWidth="3" fill="none" {...draw} />
          <motion.circle cx="113" cy="96" r="8" fill={accent} initial={{ scale: 0 }} animate={{ scale: 1 }} />
          <motion.path
            d="M190 130 C210 80, 226 170, 246 120 S278 80, 292 118"
            stroke={PURPLE}
            strokeWidth="4"
            fill="none"
            {...draw}
          />
        </>
      )}
      {(title === "Сдача и сервис" || title === "Передача" || title === "Присылаете КП") && (
        <>
          <motion.path d="M52 50 H168 L206 88 V176 H52 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M168 50 V88 H206" stroke={accent} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M74 112 H176 M74 136 H160" stroke={accent} strokeWidth="3" {...draw} />
          <motion.path d="M230 78 H278 V150 H230 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M242 104 H266 M242 126 H260" stroke={accent} strokeWidth="3" {...draw} />
        </>
      )}
    </svg>
  );
}

export function Process({
  steps,
  label = "Процесс",
  title = "Как мы ведём проект",
  text = "Понятные этапы работы с фиксацией результата на каждом шаге.",
  accent = ORANGE,
  className = "bg-white",
}: {
  steps: { n: string; title: string; desc: string }[];
  label?: string;
  title?: string;
  text?: string;
  accent?: string;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      steps.length - 1,
      Math.max(0, Math.floor(value * steps.length)),
    );
    setActive((current) => (current === next ? current : next));
  });

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = window.scrollY + section.getBoundingClientRect().top;
    const travel = Math.max(1, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + travel * ((index + 0.45) / steps.length),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-step="${active}"]`);
    if (!list || !item) return;
    const left = item.offsetLeft - list.clientWidth / 2 + item.clientWidth / 2;
    const top = item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2;
    list.scrollTo({
      left: Math.max(0, left),
      top: Math.max(0, top),
      behavior: "smooth",
    });
  }, [active]);

  const current = steps[active];

  return (
    <>
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      style={{ height: `${100 + (steps.length - 1) * 55}svh` }}
    >
      <div className="sticky top-[5.5rem] flex h-[calc(100svh-5.5rem)] flex-col justify-center overflow-hidden md:top-[7.75rem] md:h-[calc(100svh-7.75rem)]">
        <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-5 py-4 md:py-6">
          <SectionHead
            label={label}
            title={title}
            text={text || "Прокрутите страницу, чтобы перейти к следующему шагу."}
            titleClassName="max-lg:text-2xl"
          />

          <div className="mt-4 grid min-h-0 min-w-0 flex-1 gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
            <div className="flex min-h-0 min-w-0 flex-col">
              <div className="mb-3 flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8a8f96]">
                <span>
                  Шаг {current.n} из {String(steps.length).padStart(2, "0")}
                </span>
                <span>{Math.round(((active + 1) / steps.length) * 100)}%</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-[#eceef1]">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{
                    width: `${((active + 1) / steps.length) * 100}%`,
                    background: accent,
                  }}
                />
              </div>

              <ol
                ref={listRef}
                className="mt-3 flex w-full min-w-0 gap-2 overflow-x-auto pb-1 lg:mt-4 lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-y-auto"
              >
                {steps.map((step, index) => {
                  const selected = index === active;
                  const done = index < active;
                  return (
                    <li key={step.n} className="shrink-0 lg:shrink">
                      <button
                        type="button"
                        data-step={index}
                        onClick={(event) => {
                          event.currentTarget.blur();
                          goTo(index);
                        }}
                        aria-current={selected ? "step" : undefined}
                        className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2 text-left transition ${
                          selected
                            ? "border-[#f47a20] bg-white"
                            : "border-transparent bg-white/70 hover:border-[#e7e8ea]"
                        }`}
                      >
                        <span
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[12px] font-extrabold"
                          style={{
                            background: selected || done ? accent : "#e7e8ea",
                            color: selected || done ? "white" : "#5d6168",
                          }}
                        >
                          {step.n}
                        </span>
                        <span className="hidden min-w-[9rem] lg:block">
                          <span className="block text-[14px] font-bold text-[#15171b]">
                            {step.title}
                          </span>
                          <span className="mt-1 block text-[13px] leading-snug text-[#5d6168]">
                            {step.desc}
                          </span>
                        </span>
                        <span className="max-w-[11rem] text-[12px] font-semibold leading-snug text-[#15171b] lg:hidden">
                          {step.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-[#eceef1] bg-white p-3 md:p-4">
              <motion.div
                key={current.n}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="order-2 mt-2 h-[84px] shrink-0 lg:order-1 lg:mt-0 lg:h-auto lg:min-h-[180px] lg:flex-1">
                  <ProcessVisual title={current.title} accent={accent} />
                </div>
                <div className="order-1 lg:order-2">
                  <p
                    className="text-[12px] font-bold uppercase tracking-[0.08em] lg:mt-3"
                    style={{ color: accent }}
                  >
                    Шаг {current.n}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-[#15171b] md:text-2xl">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168] md:text-[15px]">
                    {current.desc}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className={`${className} pb-16`}>
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="font-display text-2xl font-extrabold text-[#15171b]">Все шаги</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {steps.map((step) => (
            <li key={step.n} className="rounded-xl border border-[#eceef1] bg-white p-5">
              <p className="text-[12px] font-bold" style={{ color: accent }}>
                Шаг {step.n}
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-[#15171b]">{step.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
    </>
  );
}
