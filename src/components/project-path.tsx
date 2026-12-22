import { StagePicker } from "@/components/stage-picker";
import { serviceBySlug } from "@/content/catalog";

const STEPS = [
  { slug: "tehnicheskie-usloviya", title: "ТУ" },
  { slug: "proekt-i-smeta", title: "Проект" },
  { slug: "postavka-i-montazh", title: "Монтаж" },
  { slug: "naladka-i-efi", title: "Наладка" },
  { slug: "vvod-v-ekspluataciyu", title: "Допуск" },
  { slug: "tehnicheskoe-obsluzhivanie", title: "Обслуживание" },
];

export function ProjectPath() {
  const steps = STEPS.map((step) => {
    const service = serviceBySlug(step.slug);
    return {
      title: step.title,
      text: service?.lead ?? step.title,
      href: service?.path,
    };
  });

  return <StagePicker steps={steps} />;
}
