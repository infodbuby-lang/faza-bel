import { useState } from "react";
import { Link } from "react-router-dom";
import { ORANGE } from "@/lib/constants";

export type StageItem = {
  title: string;
  text: string;
  href?: string;
};

export function StagePicker({ steps }: { steps: StageItem[] }) {
  const [active, setActive] = useState(0);
  const current = steps[active];

  return (
    <div className="mt-8">
      <ol className="flex gap-3 overflow-x-auto pb-2 lg:overflow-visible">
        {steps.map((step, index) => {
          const selected = index === active;
          return (
            <li key={step.title} className="w-[240px] shrink-0 lg:w-auto lg:min-w-0 lg:flex-1 lg:shrink">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(index)}
                className={`flex h-full w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${
                  selected
                    ? "border-[#f47a20] bg-white"
                    : "border-[#eceef1] bg-white hover:border-[#f47a20]"
                }`}
              >
                <span className="text-[12px] font-bold" style={{ color: ORANGE }}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[14px] font-bold text-[#15171b]">{step.title}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-[#5d6168]">{step.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 rounded-xl bg-white p-6">
        <p className="text-[12px] font-bold" style={{ color: ORANGE }}>
          Этап {active + 1} из {steps.length}
        </p>
        <h3 className="mt-2 font-display text-2xl font-extrabold">{current.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#3d4248]">{current.text}</p>
        {current.href && (
          <Link to={current.href} className="mt-4 inline-block text-sm font-semibold text-[#f47a20]">
            Открыть этап
          </Link>
        )}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="rounded-md border border-[#eceef1] px-4 py-2 text-sm font-semibold disabled:opacity-40"
            disabled={active === 0}
            onClick={() => setActive((value) => Math.max(0, value - 1))}
          >
            Назад
          </button>
          <button
            type="button"
            className="rounded-md px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
            style={{ background: ORANGE }}
            disabled={active === steps.length - 1}
            onClick={() => setActive((value) => Math.min(steps.length - 1, value + 1))}
          >
            Дальше
          </button>
        </div>
      </div>
    </div>
  );
}
