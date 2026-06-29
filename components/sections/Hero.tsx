import Image from "next/image";
import Button from "@/components/ui/Button";
import { WhatsAppIcon, PhoneIcon, StarIcon } from "@/components/ui/Icons";
import { siteConfig, whatsappUrl, telUrl } from "@/data/siteConfig";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-sand to-cream"
    >
      {/* Forme decorative soft */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-nude/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blush/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        {/* Testo */}
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-medium text-rosewood ring-1 ring-nude">
            <StarIcon className="h-3.5 w-3.5" />
            {siteConfig.tagline}
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] text-espresso sm:text-5xl lg:text-6xl">
            Prenditi cura di te,
            <span className="text-rosewood"> ti aspettiamo</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-mocha">
            Massaggi, trattamenti viso e corpo, ceretta e molto altro in un
            ambiente accogliente e professionale. Prenotare non è mai stato così
            semplice.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {siteConfig.primaryCTA}
            </Button>
            <Button href={telUrl()} variant="secondary" size="lg">
              <PhoneIcon className="h-5 w-5" />
              Chiama ora
            </Button>
          </div>

          <p className="mt-5 text-sm text-mocha/80">
            Risposta rapida su WhatsApp · Nessuna attesa al telefono
          </p>
        </div>

        {/* Immagine / placeholder */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl2 bg-nude shadow-soft ring-1 ring-white/40">
            {/* TODO: sostituire con una foto reale del centro (public/images/hero.jpg) */}
            <Image
              src={siteConfig.images.hero}
              alt="Trattamento di benessere al centro estetico"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Badge fluttuante */}
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-card ring-1 ring-nude/60">
            <div className="flex text-blush">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </div>
            <div className="text-xs leading-tight text-mocha">
              <p className="font-semibold text-espresso">Clienti felici</p>
              <p>Esperienza curata nei dettagli</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
