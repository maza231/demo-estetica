import Section, { SectionHeading } from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { serviceCategories } from "@/data/services";
import { whatsappUrl } from "@/data/siteConfig";

export default function Services() {
  return (
    <Section id="servizi" className="bg-cream">
      <SectionHeading
        eyebrow="Servizi & Prezzi"
        title="I nostri trattamenti"
        subtitle="Prezzi chiari e trasparenti. Scegli il trattamento e prenota in pochi secondi su WhatsApp."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {serviceCategories.map((category) => {
          const message = `Ciao! Vorrei prenotare un trattamento della categoria "${category.title}" ✨`;
          return (
            <Card key={category.id} className="flex flex-col">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-espresso">
                    <span aria-hidden="true">{category.icon}</span>
                    {category.title}
                  </h3>
                  {category.blurb && (
                    <p className="mt-1 text-sm text-mocha">{category.blurb}</p>
                  )}
                </div>
              </div>

              <ul className="flex-1 divide-y divide-nude/60">
                {category.services.map((service) => (
                  <li
                    key={service.name}
                    className="flex items-baseline justify-between gap-4 py-3"
                  >
                    <div>
                      <p className="font-medium text-espresso">
                        {service.name}
                      </p>
                      {service.description && (
                        <p className="mt-0.5 text-sm text-mocha">
                          {service.description}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 whitespace-nowrap font-serif text-lg font-semibold text-rosewood">
                      {service.price}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                href={whatsappUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="mt-6 w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Prenota {category.title}
              </Button>
            </Card>
          );
        })}
      </div>

      <p className="mt-8 text-center text-sm text-mocha/80">
        I prezzi possono variare in base alla durata e alle esigenze
        specifiche. {/* TODO: nota reale */}
      </p>
    </Section>
  );
}
