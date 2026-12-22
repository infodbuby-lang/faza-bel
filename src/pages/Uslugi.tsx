import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { ProjectPath } from "@/components/project-path";
import { SectionHead } from "@/components/section-head";
import { SERVICES } from "@/content/catalog";
import { ORANGE, PAGE_PHOTOS } from "@/lib/constants";

const GROUPS = [
  { title: "Подготовка", slugs: ["tehnicheskie-usloviya", "proekt-i-smeta", "akt-razgranicheniya"] },
  { title: "Монтаж и проверка", slugs: ["postavka-i-montazh", "naladka-i-efi", "ispolnitelnaya-dokumentaciya"] },
  { title: "Запуск и эксплуатация", slugs: ["vvod-v-ekspluataciyu", "tehnicheskoe-obsluzhivanie", "podgotovka-k-zime", "remont-i-modernizaciya"] },
];

export default function UslugiPage() {
  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "Услуги" }]} />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">
            Услуги по электроснабжению в Минске и Минской области
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65">
            Этапы цикла можно заказать отдельно или связать в один путь: от
            технических условий до обслуживания.
          </p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Путь проекта" title="Семь шагов от условий до обслуживания" />
          <ProjectPath />
          {GROUPS.map((group) => (
            <div key={group.title} className="mt-12">
              <h2 className="font-display text-2xl font-extrabold">{group.title}</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {group.slugs.map((slug) => {
                  const service = SERVICES.find((item) => item.slug === slug);
                  if (!service) return null;
                  return (
                    <Link
                      key={slug}
                      to={service.path}
                      className="overflow-hidden rounded-xl border border-[#eceef1] transition hover:border-[#f47a20]"
                    >
                      {PAGE_PHOTOS[service.slug] && (
                        <img src={PAGE_PHOTOS[service.slug].src} alt={PAGE_PHOTOS[service.slug].alt} className="h-36 w-full object-cover" />
                      )}
                      <div className="p-5">
                      <h3 className="font-bold">{service.name}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">
                        {service.lead}
                      </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
          <Link
            to="/vyzov-elektrika"
            className="mt-10 inline-flex rounded-md px-6 py-3 text-sm font-semibold text-white"
            style={{ background: ORANGE }}
          >
            Разовый вызов электрика
          </Link>
        </div>
      </section>
      <CtaBand
        label="Расчёт"
        title="Рассчитаем стоимость под ваш объект"
        text="Оставьте заявку — инженер уточнит задачу и подготовит расчёт."
      />
    </>
  );
}
