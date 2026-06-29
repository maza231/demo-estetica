import {
  WhatsAppIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
} from "@/components/ui/Icons";
import {
  siteConfig,
  whatsappUrl,
  telUrl,
  formattedPhone,
} from "@/data/siteConfig";

export default function Footer() {
  const { address, hours } = siteConfig;

  return (
    <footer
      id="contatti"
      className="scroll-mt-24 border-t border-nude/60 bg-espresso text-cream"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <p className="font-serif text-xl font-semibold">
            {siteConfig.businessName}
          </p>
          <p className="mt-2 text-sm text-cream/70">{siteConfig.tagline}</p>
        </div>

        {/* Contatti */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-blush">
            Contatti
          </h3>
          <ul className="space-y-3 text-sm text-cream/80">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-cream"
              >
                <WhatsAppIcon className="h-4 w-4 text-blush" />
                Scrivici su WhatsApp
              </a>
            </li>
            <li>
              <a
                href={telUrl()}
                className="inline-flex items-center gap-2 hover:text-cream"
              >
                <PhoneIcon className="h-4 w-4 text-blush" />
                {formattedPhone()}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-cream"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Dove siamo */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-blush">
            Dove siamo
          </h3>
          <a
            href={address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-2 text-sm text-cream/80 hover:text-cream"
          >
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-blush" />
            <span>
              {address.street}
              <br />
              {address.cap} {address.city}
            </span>
          </a>
        </div>

        {/* Orari */}
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-blush">
            <ClockIcon className="h-4 w-4" />
            Orari
          </h3>
          <ul className="space-y-2 text-sm text-cream/80">
            {hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-cream/60">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-cream/50 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. Tutti i
            diritti riservati.
          </p>
          <p>P.IVA 00000000000 {/* TODO */}</p>
        </div>
      </div>
    </footer>
  );
}
