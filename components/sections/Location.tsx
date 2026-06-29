import Image from "next/image";
import Section, { SectionHeading } from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { MapPinIcon, ClockIcon, PhoneIcon } from "@/components/ui/Icons";
import { siteConfig, telUrl, formattedPhone } from "@/data/siteConfig";

export default function Location() {
  const { address, hours } = siteConfig;

  return (
    <Section id="dove-siamo" className="bg-sand/60">
      <SectionHeading
        eyebrow="Dove siamo"
        title="Vieni a trovarci"
        subtitle="Un ambiente accogliente e rilassante, facile da raggiungere."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Card className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <span className="rounded-full bg-nude/60 p-3 text-rosewood">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-espresso">Indirizzo</h3>
              <p className="mt-1 text-mocha">
                {address.street}
                <br />
                {address.cap} {address.city}
              </p>
              <Button
                href={address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                className="mt-2 px-0"
              >
                Apri in Google Maps →
              </Button>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="rounded-full bg-nude/60 p-3 text-rosewood">
              <ClockIcon className="h-5 w-5" />
            </span>
            <div className="w-full">
              <h3 className="font-semibold text-espresso">Orari di apertura</h3>
              <ul className="mt-2 space-y-1.5 text-mocha">
                {hours.map((h) => (
                  <li
                    key={h.days}
                    className="flex justify-between gap-4 border-b border-nude/50 pb-1.5 last:border-0"
                  >
                    <span>{h.days}</span>
                    <span className="text-mocha/70">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="rounded-full bg-nude/60 p-3 text-rosewood">
              <PhoneIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-espresso">Telefono</h3>
              <a
                href={telUrl()}
                className="mt-1 inline-block text-mocha hover:text-rosewood"
              >
                {formattedPhone()}
              </a>
            </div>
          </div>
        </Card>

        {/* Foto interno / link alla mappa */}
        {/* TODO: incorporare la mappa reale di Google Maps (iframe) */}
        <a
          href={address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block min-h-[280px] overflow-hidden rounded-xl2 shadow-card ring-1 ring-nude/60"
        >
          <Image
            src={siteConfig.images.interior}
            alt="Interno del centro estetico"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-espresso/30" />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-sm font-medium text-espresso shadow-soft">
            <MapPinIcon className="h-4 w-4 text-rosewood" />
            Apri la mappa
          </span>
        </a>
      </div>
    </Section>
  );
}
