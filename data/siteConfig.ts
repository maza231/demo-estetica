export const siteConfig = {
  businessName: "Nome Centro Estetico", // TODO: sostituire con il nome reale
  tagline: "Centro estetico & benessere",
  websiteObjective:
    "Attirare nuove clienti, mostrare i servizi con i prezzi e rendere facilissimo prenotare via WhatsApp o telefono.",

  primaryCTA: "Prenota un appuntamento",
  secondaryCTA: "Vedi servizi e prezzi",

  // Numero in formato internazionale SENZA + e senza spazi (39 = Italia).
  phoneNumber: "393000000000", // TODO: numero reale
  whatsappNumber: "393000000000", // TODO: numero WhatsApp reale (di solito uguale)

  email: "ciao@esempio.it", // TODO: sostituire

  address: {
    street: "Via Roma 1", // TODO
    city: "Milano", // TODO
    cap: "20100", // TODO
    mapsUrl: "https://maps.google.com/?q=Via+Roma+1+Milano", // TODO
  },

  hours: [
    { days: "Lun – Ven", time: "9:00 – 19:00" },
    { days: "Sabato", time: "9:00 – 17:00" },
    { days: "Domenica", time: "Chiuso" },
  ],

  social: {
    instagram: "https://instagram.com/", // TODO
    facebook: "https://facebook.com/", // TODO
  },

  // Immagini fittizie (Unsplash) per la demo.
  // TODO: sostituire con foto reali in /public/images.
  images: {
    hero: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
    interior:
      "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80",
  },
} as const;

const defaultWhatsappMessage = "Ciao! Vorrei prenotare un appuntamento ✨";

export function whatsappUrl(message: string = defaultWhatsappMessage): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function telUrl(): string {
  return `tel:+${siteConfig.phoneNumber}`;
}

export function formattedPhone(): string {
  // Mostra il numero in modo leggibile partendo dal formato internazionale.
  const n = siteConfig.phoneNumber;
  if (n.startsWith("39")) {
    return `+39 ${n.slice(2)}`;
  }
  return `+${n}`;
}
