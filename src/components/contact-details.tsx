import { Mail, MapPin, Phone, Send } from "lucide-react";
import { ORANGE } from "@/lib/constants";

const ADDRESS =
  "222210, Республика Беларусь, Особая экономическая зона Китайско-Белорусский индустриальный парк «Великий камень».";

export function ContactDetails({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "text-white/80" : "text-[#3d4248]";
  const muted = tone === "dark" ? "text-white/60" : "text-[#5d6168]";
  const chip = tone === "dark" ? "bg-white/10" : "bg-[#f3f4f6]";

  return (
    <div className={`mt-6 flex flex-col gap-4 text-sm ${text}`}>
      <a href="tel:+375291060170" className="flex items-center gap-3 font-semibold">
        <span className={`grid h-10 w-10 place-items-center rounded-md ${chip}`}>
          <Phone size={16} style={{ color: ORANGE }} />
        </span>
        +375 (29) 10-60-170
      </a>
      <a href="mailto:info@fazabel.by" className="flex items-center gap-3 underline underline-offset-2">
        <span className={`grid h-10 w-10 place-items-center rounded-md ${chip}`}>
          <Mail size={16} style={{ color: ORANGE }} />
        </span>
        info@fazabel.by
      </a>
      <p className={`flex items-start gap-3 ${muted}`}>
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-md ${chip}`}>
          <MapPin size={16} style={{ color: ORANGE }} />
        </span>
        <span>{ADDRESS}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        <a
          href="https://www.instagram.com/fazabel.by/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-white"
          style={{ background: ORANGE }}
        >
          Instagram
        </a>
        <a
          href="https://t.me/Fazabel"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${tone === "dark" ? "bg-white/10 text-white" : "bg-[#15171b] text-white"}`}
        >
          <Send size={16} />
          Telegram @Fazabel
        </a>
        <a
          href="viber://chat?number=%2B375291060170"
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${tone === "dark" ? "bg-white/10 text-white" : "bg-[#15171b] text-white"}`}
        >
          Viber
        </a>
      </div>
    </div>
  );
}
