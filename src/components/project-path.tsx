import { Link } from "react-router-dom";
import { ORANGE } from "@/lib/constants";

const STEPS = [
  { n: "01", title: "ТУ", href: "/uslugi/tehnicheskie-usloviya" },
  { n: "02", title: "Проект", href: "/uslugi/proekt-i-smeta" },
  { n: "03", title: "Монтаж", href: "/uslugi/postavka-i-montazh" },
  { n: "04", title: "Наладка", href: "/uslugi/naladka-i-efi" },
  { n: "05", title: "Допуск", href: "/uslugi/vvod-v-ekspluataciyu" },
  { n: "06", title: "Обслуживание", href: "/uslugi/tehnicheskoe-obsluzhivanie" },
];

export function ProjectPath() {
  return (
    <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {STEPS.map((step, index) => (
        <li key={step.href}>
          <Link
            to={step.href}
            className="flex h-full flex-col rounded-xl border border-[#eceef1] bg-white p-4 transition hover:border-[#f47a20]"
          >
            <span
              className="text-[11px] font-bold tracking-[0.16em]"
              style={{ color: ORANGE }}
            >
              {step.n}
            </span>
            <span className="mt-2 text-[14px] font-bold text-[#15171b]">
              {step.title}
            </span>
            {index < STEPS.length - 1 && (
              <span className="mt-3 hidden text-[11px] text-[#8a8f96] lg:block">
                Далее
              </span>
            )}
          </Link>
        </li>
      ))}
    </ol>
  );
}
