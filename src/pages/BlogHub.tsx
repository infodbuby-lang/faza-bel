import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ARTICLES } from "@/content/catalog";

export default function BlogHub() {
  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "Блог" }]} />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">
            Блог об электроснабжении в Минске и Минской области
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] text-white/65">
            Короткие разборы технических условий, ЭФИ, допуска, обслуживания и стоимости работ.
          </p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2">
          {ARTICLES.map((item) => (
            <Link key={item.slug} to={item.path} className="rounded-xl border border-[#eceef1] p-6 hover:border-[#f47a20]">
              <h2 className="font-display text-2xl font-extrabold">{item.h1}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5d6168]">{item.lead}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
