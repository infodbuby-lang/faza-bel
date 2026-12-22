import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm } from "@/components/contact-form";
import { FaqList } from "@/components/faq-list";
import { PagePhoto } from "@/components/page-photo";
import { SectionHead } from "@/components/section-head";
import { StagePicker } from "@/components/stage-picker";
import { WorkGallery } from "@/components/work-gallery";
import { serviceBySlug, SERVICES } from "@/content/catalog";
import { ORANGE, PAGE_PHOTOS, WORK_PHOTOS } from "@/lib/constants";

export default function ServicePage() {
  const { slug = "" } = useParams();
  const service = serviceBySlug(slug);
  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="font-display text-3xl font-extrabold">Услуга не найдена</h1>
        <Link to="/uslugi" className="mt-4 inline-block text-[#f47a20]">
          Все услуги
        </Link>
      </section>
    );
  }

  const prev = service.prev ? serviceBySlug(service.prev) : null;
  const next = service.next ? serviceBySlug(service.next) : null;
  const others = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 4);

  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2">
          <div>
          <Breadcrumbs
            items={[
              { href: "/", label: "Главная" },
              { href: "/uslugi", label: "Услуги" },
              { label: service.name },
            ]}
          />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            {service.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65">
            {service.lead}
          </p>
          <ul className="mt-6 grid gap-2 text-[14px] text-white/80 md:grid-cols-3">
            {service.benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contacts"
              className="rounded-md px-6 py-3 text-sm font-semibold text-white"
              style={{ background: ORANGE }}
            >
              Рассчитать стоимость
            </Link>
            <a
              href="tel:+375291060170"
              className="rounded-md border border-white/30 px-6 py-3 text-sm font-semibold"
            >
              Позвонить
            </a>
          </div>
          </div>
          {PAGE_PHOTOS[service.slug] && (
            <PagePhoto src={PAGE_PHOTOS[service.slug].src} alt={PAGE_PHOTOS[service.slug].alt} />
          )}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          {service.sections.map((section) => (
            <article key={section.h2} className="mb-10 max-w-3xl">
              <h2 className="font-display text-2xl font-extrabold">{section.h2}</h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-[15px] leading-relaxed text-[#3d4248]"
                >
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>

      {service.slug === "postavka-i-montazh" && (
        <WorkGallery
          label="Монтаж"
          title="Как выглядят монтажные работы"
          photos={WORK_PHOTOS.filter((photo) =>
            ["panels.jpg", "cable-trays.jpg", "belexpo-lift.jpg", "employee-hardhat.jpg", "lighting-install.jpg"].some((name) =>
              photo.src.endsWith(name),
            ),
          )}
        />
      )}
      {["remont-i-modernizaciya", "proekt-i-smeta"].includes(service.slug) && (
        <WorkGallery
          label="Работы"
          title="Трассы и освещение на объекте"
          photos={WORK_PHOTOS.filter((photo) =>
            ["cable-trays.jpg", "hall-lights.jpg", "hall-chandeliers.jpg"].some((name) =>
              photo.src.endsWith(name),
            ),
          )}
        />
      )}
      {["vvod-v-ekspluataciyu", "podgotovka-k-zime", "tehnicheskie-usloviya"].includes(service.slug) && (
        <WorkGallery
          label="Объект"
          title="Фасад и освещение"
          photos={WORK_PHOTOS.filter((photo) =>
            ["facade-night.jpg", "facade-night-front.jpg"].some((name) => photo.src.endsWith(name)),
          )}
        />
      )}
      {["akt-razgranicheniya", "ispolnitelnaya-dokumentaciya", "tehnicheskoe-obsluzhivanie"].includes(service.slug) && (
        <WorkGallery
          label="Щиты"
          title="Щиты на объекте"
          photos={WORK_PHOTOS.filter((photo) => photo.src.endsWith("panels.jpg"))}
        />
      )}
      {service.slug === "naladka-i-efi" && (
        <WorkGallery
          label="Проверка"
          title="Щиты после монтажа"
          photos={WORK_PHOTOS.filter((photo) => photo.src.endsWith("panels.jpg"))}
        />
      )}

      <section className="bg-[#f7f7f8] py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Состав работ" title="Что входит в услугу" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((item) => (
              <div key={item.title} className="rounded-xl bg-white p-5">
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Объекты" title="Для кого эта услуга" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {service.audience.map((item) => (
              <div key={item.title}>
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#5d6168]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f8] py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Порядок" title="Этапы работы" />
          <StagePicker steps={service.steps} />
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <SectionHead label="Документы" title="Документы и нормативная база" />
            <ul className="mt-6 space-y-3 text-[14px] leading-relaxed text-[#3d4248]">
              {service.documents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead label="Расчёт" title="Сроки и стоимость" />
            <p className="mt-6 text-[14px] leading-relaxed text-[#3d4248]">
              {service.timing}
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#3d4248]">
              {service.cost}
            </p>
            <Link
              to="/contacts"
              className="mt-5 inline-flex rounded-md px-5 py-3 text-sm font-semibold text-white"
              style={{ background: ORANGE }}
            >
              Оставить заявку на расчёт
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f8] py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Почему мы" title="Преимущества" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.advantages.map((item) => (
              <div key={item.title} className="rounded-xl bg-white p-5">
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5d6168]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Вопросы" title="Частые вопросы" />
          <FaqList items={service.faq} />
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 md:flex-row md:justify-between">
          {prev ? (
            <Link to={prev.path} className="text-sm font-semibold text-[#f47a20]">
              Предыдущий этап: {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={next.path} className="text-sm font-semibold text-[#f47a20]">
              Далее: {next.name}
            </Link>
          )}
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-5">
          <h2 className="font-display text-2xl font-extrabold">Другие услуги</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="rounded-md border border-[#e7e8ea] px-4 py-2 text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#15171b] py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold">Оставить заявку</h2>
            <p className="mt-3 text-[14px] text-white/65">
              Инженер уточнит объект и подготовит расчёт.
            </p>
            <ContactDetails />
          </div>
          <ContactForm source={`Услуга: ${service.name}`} />
        </div>
      </section>
    </>
  );
}
