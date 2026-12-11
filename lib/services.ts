export interface Service {
  slug: string;
  number: string;
  title: string;
  description: string;
  startingPrice: number;
  currency: string;
  image: string;
  details: string;
}

export const services: Service[] = [
  {
    slug: "website-development",
    number: "01",
    title: "creare site-uri",
    description: "rapide, adaptate pe telefon, făcute să aducă clienți",
    startingPrice: 400,
    currency: "lei",
    image: "/images/services/web.jpg",
    details:
      "de la un site simplu de prezentare până la un magazin online cu coș și plată. se încarcă repede, arată bine pe telefon și îl găsesc oamenii pe google. îți arătăm o primă variantă în câteva zile și o schimbăm împreună până e cum vrei.",
  },
  {
    slug: "mobile-application",
    number: "02",
    title: "aplicații mobile",
    description: "o singură aplicație, pe android și ios",
    startingPrice: 2000,
    currency: "lei",
    image: "/images/services/mobile.jpg",
    details:
      "o singură aplicație care merge și pe iphone, și pe android, publicată în app store și google play.",
  },
  {
    slug: "social-media-management",
    number: "03",
    title: "administrare social media",
    description: "conținut constant, care îți crește prezența",
    startingPrice: 500,
    currency: "lei/lună",
    image: "/images/services/social_media.png",
    details:
      "ne ocupăm de social media ca tu să te poți concentra pe afacere. de la creare de conținut până la rapoarte, îți ținem conturile active, coerente și în creștere lună de lună.",
  },
  {
    slug: "brand-identity",
    number: "04",
    title: "identitate vizuală + strategie",
    description: "logo, culori, tipografie și manual de brand",
    startingPrice: 200,
    currency: "lei",
    image: "/images/services/branding.jpg",
    details:
      "primești logo-ul în toate formatele de care ai nevoie, culorile și fonturile scrise undeva ca să nu le mai cauți, și șabloane de postare în canva pe care le editezi singur. ca să nu ne suni de fiecare dată când ai nevoie de o poză.",
  },
  {
    slug: "photography",
    number: "05",
    title: "fotografie",
    description: "acoperire profesionistă pentru orice ocazie",
    startingPrice: 400,
    currency: "lei",
    image: "/images/services/photography.jpg",
    details:
      "surprindem momente autentice la evenimente de firmă, sărbători și întâlniri. echipament profesional, editare rapidă și livrare la rezoluție mare, ca să poți retrăi și împărtăși evenimentul.",
  },
  {
    slug: "videography",
    number: "06",
    title: "videografie",
    description: "producție cinematică, de la concept la montaj final",
    startingPrice: 400,
    currency: "lei",
    image: "/images/services/videography.jpg",
    details:
      "de la evenimente la clipuri de promovare, producem video cinematic care spune povestea ta. facem și tiktok-uri filmate cu telefonul, repede și natural, dar și video-uri super profi cu aparat profesional. depinde ce îți trebuie: ceva de postat săptămâna asta sau un material pe care îl ții ani de zile.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
