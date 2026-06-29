import Button from "@/components/ui/Button";
import { WhatsAppIcon, PhoneIcon } from "@/components/ui/Icons";
import { whatsappUrl, telUrl, siteConfig } from "@/data/siteConfig";

export default function BookingCTA() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-xl2 bg-rosewood px-6 py-14 text-center shadow-soft sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blush/40 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-espresso/30 blur-2xl"
        />

        <div className="relative">
          <h2 className="font-serif text-3xl font-semibold text-cream sm:text-4xl">
            Pronta a coccolarti?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/90">
            Scrivici su WhatsApp o chiamaci: ti aiutiamo a scegliere il
            trattamento giusto e fissiamo subito il tuo appuntamento.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="bg-cream text-espresso hover:bg-white"
            >
              <WhatsAppIcon className="h-5 w-5 text-rosewood" />
              {siteConfig.primaryCTA}
            </Button>
            <Button
              href={telUrl()}
              size="lg"
              variant="ghost"
              className="bg-transparent text-cream ring-1 ring-cream/40 hover:text-cream hover:ring-cream"
            >
              <PhoneIcon className="h-5 w-5" />
              Chiama ora
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
