import Section from "@/components/ui/Section";

const benefits = [
  {
    icon: "🤍",
    title: "Professionalità",
    text: "Estetiste qualificate e prodotti di qualità per risultati visibili.",
  },
  {
    icon: "🧖‍♀️",
    title: "Ambiente rilassante",
    text: "Uno spazio curato dove staccare la spina e prenderti cura di te.",
  },
  {
    icon: "💬",
    title: "Prenotazione facile",
    text: "Scrivi su WhatsApp o chiama: fissiamo subito il tuo appuntamento.",
  },
  {
    icon: "💖",
    title: "Trattamenti su misura",
    text: "Consigli personalizzati in base alle tue esigenze.",
  },
];

export default function Benefits() {
  return (
    <Section className="bg-cream">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="rounded-xl2 border border-nude/50 bg-white/70 p-6 text-center shadow-card"
          >
            <span className="text-3xl" aria-hidden="true">
              {b.icon}
            </span>
            <h3 className="mt-3 font-semibold text-espresso">{b.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mocha">{b.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
