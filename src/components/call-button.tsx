import { Phone } from "lucide-react";
import { ORANGE } from "@/lib/constants";

export function CallButton() {
  return (
    <a
      href="tel:+375291060170"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-lg md:hidden"
      style={{ background: ORANGE }}
    >
      <Phone size={16} />
      Позвонить
    </a>
  );
}
