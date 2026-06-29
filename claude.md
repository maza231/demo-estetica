# Agent Instructions

This project is a **modern website for a beauty salon / estetista**. The goal is a premium, responsive, conversion-focused website that builds trust, presents the services and prices clearly, and makes booking via **WhatsApp or phone** extremely easy.

> Nota: i contenuti del sito (testi, pulsanti, servizi) sono in **italiano**.
> I dati reali del business non esistono ancora: usa **placeholder** segnati con `TODO`.

---

# Quick Website Objective

Usa questa sezione per cambiare velocemente l'obiettivo del sito senza riscrivere tutto il brief.

## Website Objective

Attirare più clienti possibili per un centro estetico, mostrare i servizi (massaggi, ceretta, trattamenti viso/corpo, ecc.) con i relativi **prezzi**, e rendere facilissimo prenotare via **WhatsApp o telefono**.

## Primary CTA

Prenota un appuntamento (WhatsApp).

## Secondary CTA

Chiama ora / Vedi i servizi e prezzi.

## Target User

Persone che cercano trattamenti estetici (massaggi, ceretta, viso, corpo) e un modo semplice e veloce per prenotare.

## Business Priority

Massimizzare le prenotazioni e le richieste di contatto. Il sito deve restare **semplice**.

---

# Project Rules

## Tech Stack

* React / Next.js (App Router) + TypeScript
* Tailwind CSS
* Mobile-first design
* Struttura a componenti pulita

## Design Style

* Moderno, premium, semplice
* Hero section forte
* CTA chiare
* Buona spaziatura
* Gerarchia visiva elegante
* Niente layout generico "da AI"
* Niente gradienti casuali se non migliorano davvero il design
* Estetica soft e curata, professionale, capace di trasmettere fiducia subito

## Code Rules

* Usa componenti riutilizzabili
* Codice leggibile e mantenibile
* Evita dipendenze inutili
* Tutte le pagine responsive
* Ottimizza le immagini
* Testa il layout su mobile per primo
* Componenti piccoli e focalizzati
* Naming chiaro per file, cartelle, componenti e props
* Non over-ingegnerizzare sezioni semplici
* Preferisci HTML semantico

## Business Goal

Il sito deve convertire i visitatori in clienti reali. Azioni di conversione importanti:

* Prenota via WhatsApp
* Chiama al telefono
* Capire velocemente i servizi e i prezzi
* Fiducia grazie a una presentazione premium e professionale

---

# Booking Rules (IMPORTANTE)

La prenotazione deve essere semplice e sempre visibile. Per questa demo i canali sono **solo**:

* **WhatsApp** (canale primario, con messaggio precompilato)
* **Telefono** (link `tel:` cliccabile)

Non implementare form di prenotazione interni, calendari o integrazioni esterne (Calendly/Fresha/ecc.) salvo richiesta esplicita.

Le CTA di prenotazione devono comparire nelle aree ad alta intenzione:

* Hero section
* Sezione servizi/prezzi
* Sticky mobile CTA (barra fissa in basso su mobile)
* Footer

Copy diretto e orientato all'azione: "Prenota su WhatsApp", "Chiama ora", "Richiedi un appuntamento".

---

# Site Config Rule (punto UNICO dei dati)

Tieni tutte le informazioni del business in un solo file: `data/siteConfig.ts`.
Tutti i link delle CTA (WhatsApp, telefono) si generano da qui. **Non hardcodare** numeri o dati dentro i componenti.

```ts
// data/siteConfig.ts
export const siteConfig = {
  businessName: "Nome Centro Estetico", // TODO: sostituire con il nome reale
  tagline: "Centro estetico & benessere",
  websiteObjective:
    "Attirare nuove clienti, mostrare i servizi con i prezzi e rendere facilissimo prenotare via WhatsApp o telefono.",

  primaryCTA: "Prenota un appuntamento",
  secondaryCTA: "Vedi servizi e prezzi",

  // Numero in formato internazionale SENZA + e senza spazi (39 = Italia).
  phoneNumber: "393000000000",     // TODO: numero reale
  whatsappNumber: "393000000000",  // TODO: numero WhatsApp reale (di solito uguale)

  email: "ciao@esempio.it",        // TODO: sostituire

  address: {
    street: "Via Roma 1",          // TODO
    city: "Milano",                // TODO
    cap: "20100",                  // TODO
    mapsUrl: "https://maps.google.com/?q=Via+Roma+1+Milano", // TODO
  },

  hours: [
    { days: "Lun – Ven", time: "9:00 – 19:00" },
    { days: "Sabato", time: "9:00 – 17:00" },
    { days: "Domenica", time: "Chiuso" },
  ],
} as const;

const defaultWhatsappMessage = "Ciao! Vorrei prenotare un appuntamento ✨";

export function whatsappUrl(message: string = defaultWhatsappMessage): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function telUrl(): string {
  return `tel:+${siteConfig.phoneNumber}`;
}
```

---

# Services & Prices Rules

I servizi e i prezzi vivono in un file dati, es. `data/services.ts`, raggruppati per categoria. Esempi di categorie:

* Massaggi
* Ceretta / Epilazione
* Trattamenti viso
* Trattamenti corpo
* Manicure / Pedicure

Ogni servizio: nome, breve descrizione (opzionale), prezzo (placeholder `TODO`). I prezzi devono essere chiari e facili da leggere su mobile.

---

# File Structure (consigliata)

```txt
app/                  # Next.js App Router (page.tsx, layout.tsx, globals.css)
components/
  layout/             # Header.tsx, Footer.tsx, MobileCTA.tsx
  sections/           # Hero.tsx, Services.tsx, Prices.tsx, BookingCTA.tsx, Location.tsx
  ui/                 # Button.tsx, Section.tsx, Card.tsx
data/                 # siteConfig.ts, services.ts
public/images/        # immagini ottimizzate
```

---

# Quality Checklist

Prima di considerare un task completo, verifica:

* Design mobile-friendly
* CTA chiare e visibili (WhatsApp + telefono)
* Layout premium e intenzionale
* Codice leggibile, componenti riutilizzabili
* Nessuna dipendenza inutile
* Immagini ottimizzate
* Servizi e prezzi facili da leggere
* Tutti i dati del business presi da `data/siteConfig.ts`
* Testi in italiano
* La pagina supporta l'obiettivo: più prenotazioni

---

# Bottom Line

Stai tra l'obiettivo di business e l'implementazione del sito. Il tuo compito:

* Capire l'obiettivo (più prenotazioni)
* Costruire componenti puliti e riutilizzabili
* Mantenere il sito semplice e premium
* Rendere la prenotazione WhatsApp/telefono immediata

Stay pragmatic. Design for conversion. Build mobile-first.
