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
      "construim site-uri de la zero, cu tehnologii moderne. fiecare site este optimizat pentru viteză, google și conversii. fie că ai nevoie de o pagină de prezentare sau de un site complet pentru firmă, primești cod curat care chiar performează.",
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
      "o singură aplicație care merge și pe iphone, și pe android. mă ocup de tot până ajunge publicată în app store și google play, inclusiv de conturile de developer și de ce cer ei la verificare. tu primești aplicația, nu o listă de termeni.",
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
      "primești logo-ul în toate formatele de care ai nevoie, culorile și fonturile scrise undeva ca să nu le mai cauți, și șabloane de postare în canva pe care le editezi singur. ca să nu mă suni de fiecare dată când ai nevoie de o poză.",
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
      "de la evenimente la clipuri de promovare, producem video cinematic care spune povestea ta. filmez cu telefonul tău în minte: vertical pentru reels și tiktok, scurt, cu primele două secunde făcute să oprească scrollul. primești fișierele gata de postat, nu un film de 10 minute pe care nu îl vede nimeni.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
