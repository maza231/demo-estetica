import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { siteConfig, whatsappUrl } from "@/data/siteConfig";

const navLinks = [
  { href: "#servizi", label: "Servizi & Prezzi" },
  { href: "#dove-siamo", label: "Dove siamo" },
  { href: "#contatti", label: "Contatti" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-nude/50 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-serif text-lg font-semibold text-espresso">
            {siteConfig.businessName}
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-rosewood">
            {siteConfig.tagline}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-mocha transition-colors hover:text-rosewood"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          size="md"
          className="hidden sm:inline-flex"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Prenota
        </Button>
      </div>
    </header>
  );
}
