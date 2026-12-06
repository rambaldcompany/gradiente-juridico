import type { Locale } from "@/lib/locale";
import { media } from "@/lib/media";

export type BrochureGroup = {
  slug: string;
  number: string;
  column: "ip" | "business";
  title: string;
  lines: string[];
  image: string;
  serviceSlugs: string[];
};

type Record = {
  slug: string;
  number: string;
  column: "ip" | "business";
  image: string;
  serviceSlugs: string[];
  title: { es: string; en: string };
  lines: { es: string[]; en: string[] };
};

const records: Record[] = [
  {
    slug: "marcas-y-signos",
    number: "01",
    column: "ip",
    image: media.retail,
    serviceSlugs: ["registro-de-marcas"],
    title: { es: "Marcas y signos distintivos", en: "Trademarks and distinctive signs" },
    lines: {
      es: ["Viabilidad, registro y renovaciones", "Licencias", "Oposiciones y apelaciones"],
      en: ["Clearance, filing and renewals", "Licenses", "Oppositions and appeals"],
    },
  },
  {
    slug: "patentes-e-innovacion",
    number: "02",
    column: "ip",
    image: media.techLab,
    serviceSlugs: ["patentes-de-invencion", "disenos-industriales"],
    title: { es: "Patentes e innovación", en: "Patents and innovation" },
    lines: {
      es: ["Patentabilidad", "Patentes y modelos de utilidad", "Diseños, secretos y transferencia"],
      en: ["Patentability", "Patents and utility models", "Designs, secrets and transfer"],
    },
  },
  {
    slug: "autor-imagen-y-contenidos",
    number: "03",
    column: "ip",
    image: media.copyright,
    serviceSlugs: ["derechos-de-autor"],
    title: { es: "Autor, imagen y contenidos", en: "Author, image and content" },
    lines: {
      es: ["Contratos creativos y cesiones", "Licencias de uso", "Imagen, voz y contenidos digitales"],
      en: ["Creative contracts and assignments", "Use licenses", "Image, voice and digital content"],
    },
  },
  {
    slug: "sociedades-y-negocios",
    number: "01",
    column: "business",
    image: media.office,
    serviceSlugs: [
      "sociedades-y-gobierno-corporativo",
      "contratos-y-negocios",
      "inversion-extranjera-y-negocios-en-colombia",
    ],
    title: { es: "Sociedades y negocios", en: "Companies and business" },
    lines: {
      es: ["Constitución y gobierno corporativo", "Acuerdos de socios y alianzas", "Inversión extranjera en Colombia"],
      en: ["Incorporation and governance", "Partner agreements and alliances", "Foreign investment in Colombia"],
    },
  },
  {
    slug: "mercado-y-cumplimiento",
    number: "02",
    column: "business",
    image: media.strategy,
    serviceSlugs: ["competencia-consumo-y-publicidad", "compliance-y-gestion-de-riesgos"],
    title: { es: "Mercado y cumplimiento", en: "Market and compliance" },
    lines: {
      es: ["Consumo y publicidad", "Datos personales", "Cumplimiento, riesgos y sancionatorios"],
      en: ["Consumer and advertising", "Personal data", "Compliance, risk and sanctions"],
    },
  },
  {
    slug: "defensa-y-controversias",
    number: "03",
    column: "business",
    image: media.future,
    serviceSlugs: ["litigios-y-solucion-de-controversias"],
    title: { es: "Defensa y controversias", en: "Defense and disputes" },
    lines: {
      es: ["Litigios de PI, civiles y comerciales", "Competencia desleal y conflictos societarios", "Negociación y conciliación"],
      en: ["IP, civil and commercial litigation", "Unfair competition and corporate conflicts", "Negotiation and settlement"],
    },
  },
];

const columns = {
  es: { ip: "Propiedad intelectual", business: "Empresa, mercado y defensa", more: "Conocer más" },
  en: { ip: "Intellectual property", business: "Business, market and defense", more: "Learn more" },
};

function localize(record: Record, locale: Locale): BrochureGroup {
  return {
    slug: record.slug,
    number: record.number,
    column: record.column,
    image: record.image,
    serviceSlugs: record.serviceSlugs,
    title: record.title[locale],
    lines: record.lines[locale],
  };
}

export function listBrochure(locale: Locale = "es"): BrochureGroup[] {
  return records.map((record) => localize(record, locale));
}

export function getBrochure(slug: string, locale: Locale = "es") {
  const record = records.find((item) => item.slug === slug);
  return record ? localize(record, locale) : undefined;
}

export function brochureLabels(locale: Locale = "es") {
  return columns[locale];
}
