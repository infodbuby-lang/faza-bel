import type { FaqItem } from "@/content/catalog";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-8 divide-y divide-[#e7e8ea] border-y border-[#e7e8ea]">
      {items.map((item) => (
        <details key={item.q} className="group py-4">
          <summary className="cursor-pointer list-none text-[15px] font-semibold text-[#15171b]">
            {item.q}
          </summary>
          <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-[#5d6168]">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
