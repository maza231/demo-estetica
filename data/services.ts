export type Service = {
  name: string;
  description?: string;
  /** Prezzo come stringa già formattata, es. "€ 40" o "da € 25". TODO: prezzi reali. */
  price: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  /** Emoji/icona decorativa per la categoria. */
  icon: string;
  blurb?: string;
  /** Immagine rappresentativa (fittizia per la demo). TODO: foto reali. */
  image: string;
  services: Service[];
};

// TODO: sostituire nomi, descrizioni e prezzi con quelli reali del centro.
export const serviceCategories: ServiceCategory[] = [
  {
    id: "massaggi",
    title: "Massaggi",
    icon: "💆‍♀️",
    blurb: "Relax profondo e benessere per corpo e mente.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    services: [
      {
        name: "Massaggio rilassante",
        description: "Massaggio total body per sciogliere le tensioni.",
        price: "€ 50", // TODO
      },
      {
        name: "Massaggio decontratturante",
        description: "Mirato su schiena e cervicale.",
        price: "€ 55", // TODO
      },
      {
        name: "Massaggio drenante",
        description: "Stimola la circolazione e riduce la ritenzione.",
        price: "€ 55", // TODO
      },
    ],
  },
  {
    id: "ceretta",
    title: "Ceretta / Epilazione",
    icon: "🌿",
    blurb: "Pelle liscia e curata con prodotti delicati.",
    image:
      "https://images.unsplash.com/photo-1696192410531-dc179772a0e8?auto=format&fit=crop&w=800&q=80",
    services: [
      { name: "Mezza gamba", price: "€ 15" }, // TODO
      { name: "Gamba intera", price: "€ 25" }, // TODO
      { name: "Ascelle", price: "€ 10" }, // TODO
      { name: "Inguine", price: "da € 12" }, // TODO
      { name: "Baffetto / sopracciglia", price: "€ 8" }, // TODO
    ],
  },
  {
    id: "viso",
    title: "Trattamenti viso",
    icon: "✨",
    blurb: "Pulizia, idratazione e luminosità per la tua pelle.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    services: [
      {
        name: "Pulizia viso profonda",
        description: "Detersione, esfoliazione ed estrazione.",
        price: "€ 45", // TODO
      },
      {
        name: "Trattamento idratante",
        description: "Per pelli secche e spente.",
        price: "€ 50", // TODO
      },
      {
        name: "Trattamento anti-age",
        description: "Rassodante e levigante.",
        price: "€ 60", // TODO
      },
    ],
  },
  {
    id: "corpo",
    title: "Trattamenti corpo",
    icon: "🤍",
    blurb: "Trattamenti mirati per silhouette e benessere.",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80",
    services: [
      {
        name: "Trattamento anticellulite",
        description: "Ciclo personalizzato su misura.",
        price: "da € 40", // TODO
      },
      {
        name: "Scrub corpo",
        description: "Esfoliazione e idratazione totale.",
        price: "€ 35", // TODO
      },
      {
        name: "Trattamento rassodante",
        price: "€ 45", // TODO
      },
    ],
  },
  {
    id: "mani-piedi",
    title: "Manicure / Pedicure",
    icon: "💅",
    blurb: "Mani e piedi sempre curati e impeccabili.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    services: [
      { name: "Manicure semplice", price: "€ 18" }, // TODO
      { name: "Manicure con semipermanente", price: "€ 28" }, // TODO
      { name: "Pedicure estetica", price: "€ 30" }, // TODO
      { name: "Ricostruzione unghie", price: "da € 40" }, // TODO
    ],
  },
];
