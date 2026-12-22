"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { SectionHead } from "@/components/section-head";
import { ELEKTRO_STEPS, ORANGE, PURPLE } from "@/lib/constants";

const HOW = [
  "Считаем мощность объекта и получаем технические условия.",
  "Готовим проект и смету и согласуем документацию.",
  "Оформляем акт границ балансовой принадлежности.",
  "Подбираем, поставляем и монтируем электрооборудование.",
  "Налаживаем установку и проводим электрофизические измерения.",
  "Собираем исполнительную документацию, паспорта и акт технической готовности.",
  "Получаем акт осмотра и допуска электроустановок.",
  "Заключаем договор электроснабжения.",
  "Ведём обслуживание и назначаем ответственного за электрохозяйство.",
  "Готовим объект к осенне-зимнему периоду.",
  "Выполняем текущий ремонт или начинаем модернизацию сетей.",
];

function StageVisual({ index }: { index: number }) {
  const stroke = ORANGE;
  const ink = "#15171b";
  const draw = {
    initial: { pathLength: 0, opacity: 0.2 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 0.9, ease: "easeInOut" as const },
  };

  return (
    <svg
      viewBox="0 0 320 220"
      className="h-full w-full"
      role="img"
      aria-label={HOW[index]}
    >
      <rect x="8" y="8" width="304" height="204" rx="18" fill="#f7f7f8" />
      {index === 0 && (
        <>
          <motion.path d="M48 150 H150" stroke={ink} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M70 150 V78 H128 V150" stroke={stroke} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M86 108 H112" stroke={stroke} strokeWidth="3" {...draw} />
          <motion.path d="M176 58 H272 V168 H176 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M192 86 H256 M192 110 H240 M192 134 H248" stroke={stroke} strokeWidth="3" {...draw} />
        </>
      )}
      {index === 1 && (
        <>
          <motion.path d="M52 46 H168 V176 H52 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M68 74 H152 M68 98 H140 M68 122 H148 M68 146 H124" stroke={stroke} strokeWidth="3" {...draw} />
          <motion.path d="M196 70 H272 V150 H196 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M210 96 H258 M210 118 H246" stroke={stroke} strokeWidth="3" {...draw} />
          <motion.path d="M214 168 L232 186 L268 142" stroke={stroke} strokeWidth="4" fill="none" {...draw} />
        </>
      )}
      {index === 2 && (
        <>
          <motion.path d="M40 110 H280" stroke={ink} strokeWidth="3" {...draw} />
          <motion.path d="M160 46 V174" stroke={stroke} strokeWidth="3" strokeDasharray="8 8" {...draw} />
          <motion.path d="M58 70 H140 V150 H58 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M180 70 H262 V150 H180 Z" stroke={stroke} strokeWidth="3" fill="white" {...draw} />
          <text x="78" y="116" fill={ink} fontSize="16" fontWeight="700">
            сеть
          </text>
          <text x="196" y="116" fill={stroke} fontSize="16" fontWeight="700">
            объект
          </text>
        </>
      )}
      {index === 3 && (
        <>
          <motion.path d="M70 48 H250 V176 H70 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M96 78 H150 V128 H96 Z" stroke={stroke} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M170 78 H224 V128 H170 Z" stroke={stroke} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M96 142 H224" stroke={ink} strokeWidth="3" {...draw} />
          <motion.circle cx="123" cy="103" r="8" fill={stroke} initial={{ scale: 0 }} animate={{ scale: 1 }} />
          <motion.circle cx="197" cy="103" r="8" fill={PURPLE} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.25 }} />
        </>
      )}
      {index === 4 && (
        <>
          <motion.path
            d="M40 120 C70 70, 90 170, 120 120 S170 70, 200 120 S250 170, 280 110"
            stroke={stroke}
            strokeWidth="4"
            fill="none"
            {...draw}
          />
          <motion.path d="M48 176 H272" stroke={ink} strokeWidth="3" {...draw} />
          <motion.circle cx="200" cy="120" r="7" fill={PURPLE} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }} />
        </>
      )}
      {index === 5 && (
        <>
          <motion.path d="M78 40 H190 L230 80 V180 H78 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M190 40 V80 H230" stroke={stroke} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M100 104 H200 M100 128 H188 M100 152 H176" stroke={stroke} strokeWidth="3" {...draw} />
        </>
      )}
      {index === 6 && (
        <>
          <motion.path d="M70 50 H250 V170 H70 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M96 86 H224 M96 112 H200" stroke={ink} strokeWidth="3" {...draw} />
          <motion.path d="M112 148 L142 172 L214 118" stroke={stroke} strokeWidth="5" fill="none" {...draw} />
        </>
      )}
      {index === 7 && (
        <>
          <motion.path d="M64 48 H256 V176 H64 Z" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M88 78 H232 M88 104 H210 M88 130 H220" stroke={stroke} strokeWidth="3" {...draw} />
          <motion.path d="M188 150 H236" stroke={PURPLE} strokeWidth="4" {...draw} />
        </>
      )}
      {index === 8 && (
        <>
          <motion.circle cx="118" cy="110" r="42" stroke={ink} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M118 86 V110 L138 124" stroke={stroke} strokeWidth="4" fill="none" {...draw} />
          <motion.path d="M186 78 H268 V150 H186 Z" stroke={stroke} strokeWidth="3" fill="white" {...draw} />
          <motion.path d="M202 104 H252 M202 126 H240" stroke={ink} strokeWidth="3" {...draw} />
        </>
      )}
      {index === 9 && (
        <>
          <motion.path d="M58 150 H262" stroke={ink} strokeWidth="3" {...draw} />
          <motion.path d="M78 150 V92 H118 V150" stroke={stroke} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M138 150 V70 H178 V150" stroke={stroke} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M198 150 V108 H238 V150" stroke={PURPLE} strokeWidth="3" fill="none" {...draw} />
          <motion.path d="M70 58 H250" stroke={ink} strokeWidth="3" {...draw} />
        </>
      )}
      {index === 10 && (
        <>
          <motion.path d="M48 150 H272" stroke={ink} strokeWidth="3" {...draw} />
          <motion.path d="M70 150 V100" stroke={stroke} strokeWidth="4" {...draw} />
          <motion.path d="M130 150 V78" stroke={stroke} strokeWidth="4" {...draw} />
          <motion.path d="M190 150 V112" stroke={PURPLE} strokeWidth="4" {...draw} />
          <motion.path d="M250 150 V64" stroke={PURPLE} strokeWidth="4" {...draw} />
          <motion.path d="M70 100 H250" stroke={ink} strokeWidth="2" strokeDasharray="6 6" {...draw} />
        </>
      )}
    </svg>
  );
}

export function ElektroCycleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      ELEKTRO_STEPS.length - 1,
      Math.max(0, Math.floor(value * ELEKTRO_STEPS.length)),
    );
    setActive((current) => (current === next ? current : next));
  });

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = window.scrollY + section.getBoundingClientRect().top;
    const travel = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = (index + 0.45) / ELEKTRO_STEPS.length;
    window.scrollTo({ top: top + travel * progress, behavior: "smooth" });
  };

  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-step="${active}"]`);
    if (!list || !item) return;
    const left = item.offsetLeft - list.clientWidth / 2 + item.clientWidth / 2;
    const top = item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2;
    list.scrollTo({ left: Math.max(0, left), top: Math.max(0, top), behavior: "smooth" });
  }, [active]);

  return (
    <>
    <section
      ref={sectionRef}
      className="relative bg-white"
      style={{ height: `${100 + (ELEKTRO_STEPS.length - 1) * 48}svh` }}
    >
      <div className="sticky top-[5.5rem] flex h-[calc(100svh-5.5rem)] flex-col justify-center overflow-hidden md:top-[7.75rem] md:h-[calc(100svh-7.75rem)]">
        <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-5 py-4 md:py-6">
          <SectionHead
            label="Электроснабжение"
            title="Полный цикл работ по электроснабжению"
            text="Берём на себя весь процесс — от технических условий до ежегодной подготовки к осенне-зимнему периоду. Прокрутите страницу, чтобы перейти к следующему этапу."
            titleClassName="max-lg:text-2xl"
          />

          <div className="mt-4 grid min-h-0 min-w-0 flex-1 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
            <div className="flex min-h-0 min-w-0 flex-col">
              <div className="mb-3 flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8a8f96]">
                <span>
                  Этап {String(active + 1).padStart(2, "0")} из {ELEKTRO_STEPS.length}
                </span>
                <span>{Math.round(((active + 1) / ELEKTRO_STEPS.length) * 100)}%</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-[#eceef1]">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{
                    width: `${((active + 1) / ELEKTRO_STEPS.length) * 100}%`,
                    background: ORANGE,
                  }}
                />
              </div>

              <ol
                ref={listRef}
                className="mt-3 flex w-full min-w-0 gap-2 overflow-x-auto pb-1 lg:mt-4 lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-y-auto lg:pr-1"
              >
                {ELEKTRO_STEPS.map((step, index) => {
                  const current = index === active;
                  const done = index < active;
                  return (
                    <li key={step} className="shrink-0 lg:shrink">
                      <button
                        type="button"
                        data-step={index}
                        onClick={(event) => {
                          event.currentTarget.blur();
                          goTo(index);
                        }}
                        aria-current={current ? "step" : undefined}
                        className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2 text-left transition lg:py-2.5 ${
                          current
                            ? "border-[#f47a20] bg-[#fff7f1]"
                            : "border-transparent bg-[#f7f7f8] hover:border-[#e7e8ea]"
                        }`}
                      >
                        <span
                          className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold"
                          style={{
                            background: current || done ? ORANGE : "#e7e8ea",
                            color: current || done ? "white" : "#5d6168",
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-[12px] font-semibold uppercase leading-snug ${
                            current ? "text-[#15171b]" : "text-[#5d6168]"
                          }`}
                        >
                          {step}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-[#eceef1] bg-white p-3 md:p-4">
              <motion.div
                key={active}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="order-2 mt-2 h-[84px] shrink-0 lg:order-1 lg:mt-0 lg:h-auto lg:min-h-[140px] lg:flex-1">
                  <StageVisual index={active} />
                </div>
                <div className="order-1 lg:order-2">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#f47a20] lg:mt-3">
                    Этап {String(active + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-[15px] font-extrabold uppercase leading-snug text-[#15171b] md:text-lg">
                    {ELEKTRO_STEPS[active]}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">
                    {HOW[active]}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="bg-white pb-16">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="font-display text-2xl font-extrabold text-[#15171b]">Все этапы</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {ELEKTRO_STEPS.map((step, index) => (
            <li key={step} className="rounded-xl border border-[#eceef1] bg-white p-5">
              <p className="text-[12px] font-bold text-[#f47a20]">
                Этап {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-[#15171b]">{step}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">{HOW[index]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
    </>
  );
}
