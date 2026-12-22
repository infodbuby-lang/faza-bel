import { Link } from "react-router-dom";
import { Hero } from "@/components/sections/hero";
import { WhyUs } from "@/components/sections/why-us";
import { Objects } from "@/components/sections/objects";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ProjectPath } from "@/components/project-path";
import { SectionHead } from "@/components/section-head";
import { ContactForm } from "@/components/contact-form";
import { ARTICLES, HOME_FAQ, OBJECTS as OBJECT_PAGES, SERVICES, SOLUTIONS } from "@/content/catalog";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            label="Путь проекта"
            title="От технических условий до обслуживания"
            text="Семь шагов, по которым объект проходит путь от исходных условий до рабочего обслуживания."
          />
          <ProjectPath />
        </div>
      </section>
      <section className="bg-[#f7f7f8] py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Услуги" title="Этапы можно заказать отдельно" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className="rounded-xl bg-white p-5 transition hover:shadow-sm"
              >
                <h3 className="font-bold">{service.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">
                  {service.lead}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Решения" title="Если нужна не одна услуга, а задача целиком" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {SOLUTIONS.map((item) => (
              <Link key={item.slug} to={item.path} className="rounded-xl border border-[#eceef1] p-6">
                <h3 className="font-display text-2xl font-extrabold">{item.name}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#5d6168]">{item.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#f7f7f8] py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            label="Объекты"
            title="Порядок работ зависит от типа объекта"
            text="Дом, офис, магазин, склад и объект застройщика проходят электроснабжение по-разному."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {OBJECT_PAGES.map((item) => (
              <Link key={item.slug} to={item.path} className="rounded-xl bg-white p-5">
                <h3 className="font-bold">{item.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">{item.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <WhyUs />
      <Objects />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Блог" title="Коротко о документах и порядке работ" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((item) => (
              <Link key={item.slug} to={item.path} className="rounded-xl border border-[#eceef1] p-5">
                <h3 className="font-bold">{item.h1}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">{item.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Вопросы" title="Коротко о порядке работ" />
          <FaqList items={HOME_FAQ} />
        </div>
      </section>
      <section className="bg-[#15171b] py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold">Оставить заявку</h2>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/65">
              Инженер уточнит объект в Минске или Минской области и подготовит расчёт.
            </p>
          </div>
          <ContactForm source="Главная" />
        </div>
      </section>
      <CtaBand
        label="Контакты"
        title="Обсудим ваш объект"
        text="Телефон +375 (29) 10-60-170, почта info@fazabel.by."
      />
    </>
  );
}
