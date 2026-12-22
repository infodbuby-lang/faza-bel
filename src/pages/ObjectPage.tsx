import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm } from "@/components/contact-form";
import { FaqList } from "@/components/faq-list";
import { SectionHead } from "@/components/section-head";
import { PagePhoto } from "@/components/page-photo";
import { StagePicker } from "@/components/stage-picker";
import { WorkGallery } from "@/components/work-gallery";
import { objectBySlug, serviceBySlug, solutionBySlug } from "@/content/catalog";
import { ORANGE, PAGE_PHOTOS, WORK_PHOTOS } from "@/lib/constants";

const OBJECT_PHOTOS: Record<string, string[]> = {
  ofis: ["hall-lights.jpg", "hall-chandeliers.jpg", "lighting-install.jpg", "cable-trays.jpg"],
  magazin: ["hall-lights.jpg", "hall-chandeliers.jpg", "lighting-install.jpg", "panels.jpg"],
  "sklad-proizvodstvo": ["cable-trays.jpg", "panels.jpg", "facade-night.jpg"],
  zastrojshchikam: ["facade-night.jpg", "facade-night-front.jpg", "belexpo-lift.jpg", "panels.jpg"],
};

export default function ObjectPage() {
  const { slug = "" } = useParams();
  const item = objectBySlug(slug);
  if (!item) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="font-display text-3xl font-extrabold">Страница не найдена</h1>
        <Link to="/obekty" className="mt-4 inline-block text-[#f47a20]">Все объекты</Link>
      </section>
    );
  }

  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2">
          <div>
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { href: "/obekty", label: "Объекты" }, { label: item.name }]} />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">{item.h1}</h1>
          <p className="mt-4 max-w-2xl text-[15px] text-white/65">{item.lead}</p>
          <Link to="/contacts" className="mt-8 inline-flex rounded-md px-6 py-3 text-sm font-semibold text-white" style={{ background: ORANGE }}>
            Рассчитать стоимость
          </Link>
          </div>
          {PAGE_PHOTOS[item.slug] && (
            <PagePhoto src={PAGE_PHOTOS[item.slug].src} alt={PAGE_PHOTOS[item.slug].alt} />
          )}
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-5">
          {item.sections.map((section) => (
            <article key={section.h2} className="mb-10">
              <h2 className="font-display text-2xl font-extrabold">{section.h2}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-[#3d4248]">{paragraph}</p>
              ))}
            </article>
          ))}
          <h2 className="font-display text-2xl font-extrabold">Услуги для этого объекта</h2>
          <StagePicker
            steps={item.services.flatMap((slug) => {
              const service = serviceBySlug(slug);
              return service ? [{ title: service.name, text: service.lead, href: service.path }] : [];
            })}
          />
          <ul className="mt-4 space-y-2">
            {item.services.map((slug) => {
              const service = serviceBySlug(slug);
              return service ? (
                <li key={slug}><Link to={service.path} className="font-semibold text-[#f47a20]">{service.name}</Link></li>
              ) : null;
            })}
          </ul>
          <h2 className="mt-8 font-display text-2xl font-extrabold">Подходящие решения</h2>
          <ul className="mt-4 space-y-2">
            {item.solutions.map((slug) => {
              const solution = solutionBySlug(slug);
              return solution ? (
                <li key={slug}><Link to={solution.path} className="font-semibold text-[#f47a20]">{solution.name}</Link></li>
              ) : null;
            })}
          </ul>
        </div>
      </section>
      {OBJECT_PHOTOS[item.slug] && (
        <WorkGallery
          label="Работы"
          title="Фото с объектов"
          photos={WORK_PHOTOS.filter((photo) =>
            OBJECT_PHOTOS[item.slug].some((name) => photo.src.endsWith(name)),
          )}
        />
      )}
      <section className="bg-[#f7f7f8] py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Вопросы" title="Частые вопросы" />
          <FaqList items={item.faq} />
        </div>
      </section>
      <section className="bg-[#15171b] py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold">Оставить заявку</h2>
            <ContactDetails />
          </div>
          <ContactForm source={`Объект: ${item.name}`} />
        </div>
      </section>
    </>
  );
}
