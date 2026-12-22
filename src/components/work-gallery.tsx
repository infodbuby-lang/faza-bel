import { WORK_PHOTOS } from "@/lib/constants";
import { SectionHead } from "@/components/section-head";

export function WorkGallery({
  photos = WORK_PHOTOS,
  title = "Фото с объектов",
  label = "Работы",
}: {
  photos?: typeof WORK_PHOTOS;
  title?: string;
  label?: string;
}) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead label={label} title={title} />
        <div className="mt-8 flex gap-4 overflow-x-auto pb-2">
          {photos.map((photo) => (
            <figure key={photo.src} className="w-[280px] shrink-0 overflow-hidden rounded-lg bg-[#f3f4f6]">
              <img
                src={photo.src}
                alt={photo.alt}
                className={`h-80 w-full bg-[#eceef1] ${"portrait" in photo && photo.portrait ? "object-contain" : "object-cover object-top"}`}
              />
              <figcaption className="px-3 py-2 text-[13px] text-[#5d6168]">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
