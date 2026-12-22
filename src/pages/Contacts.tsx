import { Clock } from "lucide-react";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm } from "@/components/contact-form";
import { ORANGE } from "@/lib/constants";

export default function ContactsPage() {
  return (
    <section id="contact" className="contacts-screen bg-[#15171b] py-8 text-white md:py-6">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: ORANGE }}>
            Свяжитесь с нами
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Контакты ФАЗА.БЕЛ в Минске
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-white/60">
            Оставьте заявку — инженер свяжется с вами, уточнит задачу и подготовит расчёт стоимости работ.
          </p>
          <div className="contacts-list mt-6 flex flex-col gap-5">
            <ContactDetails />
            <p className="text-sm text-white/60">Работаем в Минске и Минской области.</p>
            <div className="flex items-center gap-4 text-sm text-white/70">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-white/10">
                <Clock size={18} style={{ color: ORANGE }} />
              </span>
              Пн–Пт 9:00–18:00 · аварийный выезд по договору 24/7
            </div>
          </div>
        </div>
        <ContactForm source="Страница «Контакты»" />
      </div>
    </section>
  );
}
