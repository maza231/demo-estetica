import Image from "next/image";
import Section, { SectionHeading } from "@/components/ui/Section";
import { serviceCategories } from "@/data/services";

export default function Gallery() {
  return (
    <Section className="bg-sand/40">
      <SectionHeading
        eyebrow="Galleria"
        title="Uno sguardo ai nostri trattamenti"
        subtitle="Immagini dimostrative dell'esperienza che ti aspetta."
      />

      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {serviceCategories.map((category, i) => (
          <a
            key={category.id}
            href={`#servizi`}
            className={`group relative overflow-hidden rounded-xl2 shadow-card ring-1 ring-nude/60 ${
              i === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""
            }`}
          >
            <div
              className={`relative ${
                i === 0 ? "aspect-[16/10] lg:aspect-[3/4]" : "aspect-square"
              }`}
            >
              <Image
                src={category.image}
                alt={category.title}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent" />
              <span className="absolute bottom-3 left-3 flex items-center gap-1.5 text-sm font-semibold text-cream">
                <span aria-hidden="true">{category.icon}</span>
                {category.title}
              </span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
