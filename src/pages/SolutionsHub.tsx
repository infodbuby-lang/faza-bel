import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProjectPath } from "@/components/project-path";
import { SectionHead } from "@/components/section-head";
import { SOLUTIONS } from "@/content/catalog";

export default function SolutionsHub() {
  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "Решения" }]} />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">
            Решения под задачу объекта в Минске и Минской области
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65">
            Если нужна не одна услуга, а понятный путь, выберите задачу: подключить
            электричество, пройти цикл под ключ, сдать объект или выстроить обслуживание.
          </p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead label="Путь проекта" title="От технических условий до обслуживания" />
          <ProjectPath />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {SOLUTIONS.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="rounded-xl border border-[#eceef1] p-6 transition hover:border-[#f47a20]"
              >
                <h2 className="font-display text-2xl font-extrabold">{item.name}</h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#5d6168]">{item.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
