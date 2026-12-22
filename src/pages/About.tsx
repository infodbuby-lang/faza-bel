import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHead } from "@/components/section-head";
import { CLIENT_ADDRESS } from "@/lib/constants";

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#15171b] py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "О компании" }]} />
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">
            О компании ФАЗА.БЕЛ
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65">
            Электроснабжение и электромонтаж в Минске и Минской области. Работаем
            официально, с 2021 года, с гарантией на работы.
          </p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 lg:grid-cols-2">
          <div>
          <SectionHead label="Компания" title="Кто выполняет работы" />
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#3d4248]">
            <p>
              ФАЗА.БЕЛ занимается электроснабжением и электромонтажом: от исходных
              условий и проекта до монтажа, проверки, допуска и обслуживания.
            </p>
            <p>
              Работы выполняет общество с ограниченной ответственностью
              «СоюзДронСтрой», УНП 691703359. Юридический адрес: 222210,
              Республика Беларусь, Особая экономическая зона Китайско-Белорусский
              индустриальный парк «Великий камень».
            </p>
            <p>
              Для связи:{" "}
              <a href="tel:+375291060170" className="font-semibold text-[#f47a20]">
                +375 (29) 10-60-170
              </a>
              ,{" "}
              <a href="mailto:info@fazabel.by" className="font-semibold text-[#f47a20]">
                info@fazabel.by
              </a>
              . Адрес для клиентов: {CLIENT_ADDRESS}. Офисный график —
              понедельник–пятница, 9:00–18:00. Аварийный выезд возможен по договору
              обслуживания.
            </p>
            <p>
              Мы не публикуем цены, отзывы и номера разрешительных документов,
              которых нет в открытых реквизитах компании. Состав работ и расчёт
              готовим по конкретному объекту.
            </p>
          </div>
          <Link to="/contacts" className="mt-8 inline-block font-semibold text-[#f47a20]">
            Перейти к контактам
          </Link>
          </div>
          <img
            src="/images/works/belexpo-lift.jpg"
            alt="Монтажные работы у фасада BELEXPO"
            className="h-full max-h-[560px] w-full rounded-lg object-cover"
          />
        </div>
      </section>
      <section className="bg-[#f7f7f8] py-14">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2">
          <img
            src="/images/works/employee-hardhat.jpg"
            alt="Сотрудница компании в каске на объекте"
            className="h-[520px] w-full rounded-lg bg-[#eceef1] object-contain"
          />
          <img
            src="/images/works/lighting-install.jpg"
            alt="Монтаж кольцевых светильников"
            className="h-[520px] w-full rounded-lg bg-[#eceef1] object-contain"
          />
        </div>
      </section>
    </>
  );
}
