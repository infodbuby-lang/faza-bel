import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm } from "@/components/contact-form";
import { FaqList } from "@/components/faq-list";
import { PagePhoto } from "@/components/page-photo";
import { ProjectPath } from "@/components/project-path";
import { SectionHead } from "@/components/section-head";
import { WorkGallery } from "@/components/work-gallery";
import { serviceBySlug, solutionBySlug } from "@/content/catalog";
import { ORANGE, PAGE_PHOTOS, WORK_PHOTOS } from "@/lib/constants";

const SOLUTION_PHOTOS: Record<string, string[]> = {
  "podklyuchit-elektrichestvo": ["facade-night.jpg", "facade-night-front.jpg", "panels.jpg"],
  "elektrosnabzhenie-pod-klyuch": ["belexpo-lift.jpg", "employee-hardhat.jpg", "lighting-install.jpg", "panels.jpg"],
  "sdat-obekt-v-ekspluataciyu": ["panels.jpg", "facade-night.jpg", "facade-night-front.jpg"],
  "otvetstvennyj-za-elektrohozyajstvo": ["panels.jpg", "cable-trays.jpg"],
};

export default function SolutionPage() {
  const { slug = "" } = useParams();
  const solution = solutionBySlug(slug);
  if (!solution) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="font-display text-3xl font-extrabold">Решение не найдено</h1>
        <Link to="/resheniya" className="mt-4 inline-block text-[#f47a20]">
          Все решения
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2">
          <div>
          <Breadcrumbs
            items={[
              { href: "/", label: "Главная" },
              { href: "/resheniya", label: "Решения" },
              { label: solution.name },
            ]}
          />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            {solution.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65">
            {solution.lead}
          </p>
          <Link
            to="/contacts"
            className="mt-8 inline-flex rounded-md px-6 py-3 text-sm font-semibold text-white"
            style={{ background: ORANGE }}
          >
            Рассчитать стоимость
          </Link>
          </div>
          {PAGE_PHOTOS[solution.slug] && (
            <PagePhoto src={PAGE_PHOTOS[solution.slug].src} alt={PAGE_PHOTOS[solution.slug].alt} />
          )}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Путь проекта" title="Какие услуги нужны и в каком порядке" />
          <ProjectPath />
          <ol className="mt-8 space-y-3">
            {solution.services.map((slug, index) => {
              const service = serviceBySlug(slug);
              if (!service) return null;
              return (
                <li key={slug} className="text-[15px]">
                  <span className="font-bold" style={{ color: ORANGE }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>{" "}
                  <Link to={service.path} className="font-semibold hover:text-[#f47a20]">
                    {service.name}
                  </Link>
                  <span className="text-[#5d6168]"> — {service.lead}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-[#f7f7f8] py-14">
        <div className="mx-auto max-w-3xl px-5">
          {solution.sections.map((section) => (
            <article key={section.h2} className="mb-10">
              <h2 className="font-display text-2xl font-extrabold">{section.h2}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-[#3d4248]">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>

      {SOLUTION_PHOTOS[solution.slug] && (
        <WorkGallery
          label="Работы"
          title="Фото с объектов"
          photos={WORK_PHOTOS.filter((photo) =>
            SOLUTION_PHOTOS[solution.slug].some((name) => photo.src.endsWith(name)),
          )}
        />
      )}

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Вопросы" title="Частые вопросы" />
          <FaqList items={solution.faq} />
        </div>
      </section>

      <section className="bg-[#15171b] py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold">Оставить заявку</h2>
            <p className="mt-3 text-[14px] text-white/65">
              Опишите объект — инженер предложит порядок этапов и подготовит расчёт.
            </p>
            <ContactDetails />
          </div>
          <ContactForm source={`Решение: ${solution.name}`} />
        </div>
      </section>
    </>
  );
}
