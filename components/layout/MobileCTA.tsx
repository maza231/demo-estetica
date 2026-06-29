import { WhatsAppIcon, PhoneIcon } from "@/components/ui/Icons";
import { whatsappUrl, telUrl } from "@/data/siteConfig";

/**
 * Barra fissa in basso, visibile solo su mobile.
 * Tiene le CTA di prenotazione sempre a portata di pollice.
 */
export default function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-nude/60 bg-cream/95 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3 px-4 py-3">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-rosewood px-4 py-3 text-sm font-semibold text-cream shadow-soft active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={telUrl()}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-espresso ring-1 ring-nude active:scale-[0.98]"
        >
          <PhoneIcon className="h-4 w-4" />
          Chiama
        </a>
      </div>
    </div>
  );
}
