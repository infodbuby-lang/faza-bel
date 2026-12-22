import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { OBJECTS } from "@/content/catalog";
import { PAGE_PHOTOS } from "@/lib/constants";

export default function ObjectsHub() {
  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "Объекты" }]} />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">
            Электроснабжение по типам объектов в Минске и Минской области
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] text-white/65">
            У дома, офиса, магазина, склада и объекта застройщика разный порядок
            работ. Выберите тип объекта.
          </p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2">
          {OBJECTS.map((item) => (
            <Link key={item.slug} to={item.path} className="overflow-hidden rounded-xl border border-[#eceef1] hover:border-[#f47a20]">
              {PAGE_PHOTOS[item.slug] && (
                <img src={PAGE_PHOTOS[item.slug].src} alt={PAGE_PHOTOS[item.slug].alt} className="h-44 w-full object-cover" />
              )}
              <div className="p-6">
              <h2 className="font-display text-2xl font-extrabold">{item.name}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5d6168]">{item.lead}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
