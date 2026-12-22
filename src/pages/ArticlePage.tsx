import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { SectionHead } from "@/components/section-head";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm } from "@/components/contact-form";
import { articleBySlug, serviceBySlug, solutionBySlug } from "@/content/catalog";

export default function ArticlePage() {
  const { slug = "" } = useParams();
  const article = articleBySlug(slug);
  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="font-display text-3xl font-extrabold">Статья не найдена</h1>
        <Link to="/blog" className="mt-4 inline-block text-[#f47a20]">Все статьи</Link>
      </section>
    );
  }
  const service = serviceBySlug(article.service);
  const solution = solutionBySlug(article.solution);

  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { href: "/blog", label: "Блог" }, { label: article.h1 }]} />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">{article.h1}</h1>
          <p className="mt-4 max-w-2xl text-[15px] text-white/65">{article.lead}</p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[240px_1fr]">
          <nav aria-label="Оглавление" className="h-fit rounded-xl bg-[#f7f7f8] p-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#8a8f96]">Оглавление</p>
            <ol className="mt-3 space-y-2 text-[14px]">
              {article.sections.map((section, index) => (
                <li key={section.h2}>
                  <a href={`#razdel-${index + 1}`} className="hover:text-[#f47a20]">{section.h2}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div>
            {article.sections.map((section, index) => (
              <article key={section.h2} id={`razdel-${index + 1}`} className="mb-10 max-w-3xl scroll-mt-40">
                <h2 className="font-display text-2xl font-extrabold">{section.h2}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-[#3d4248]">{paragraph}</p>
                ))}
              </article>
            ))}
            <div className="flex flex-wrap gap-4 text-sm font-semibold">
              {service && <Link to={service.path} className="text-[#f47a20]">Услуга: {service.name}</Link>}
              {solution && <Link to={solution.path} className="text-[#f47a20]">Решение: {solution.name}</Link>}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f7f7f8] py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Вопросы" title="Частые вопросы" />
          <FaqList items={article.faq} />
        </div>
      </section>
      <section className="bg-[#15171b] py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold">Оставить заявку</h2>
            <ContactDetails />
          </div>
          <ContactForm source={`Статья: ${article.h1}`} />
        </div>
      </section>
    </>
  );
}
