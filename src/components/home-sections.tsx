import Image from "next/image";
import { BrochureGrid } from "@/components/brochure-grid";
import { LocaleLink } from "@/components/language-switch";
import { Nabla } from "@/components/nabla";
import { Reveal } from "@/components/reveal";
import { brand } from "@/lib/data";
import { listInsights } from "@/lib/insights";
import { type Locale } from "@/lib/locale";
import { listExperts } from "@/lib/team";

const steps = {
  es: [
    ["01", "Diagnóstico", "Objetivo, contexto y riesgos."],
    ["02", "Estrategia", "Alternativas, alcance, honorarios y tiempos."],
    ["03", "Ejecución", "Trámites, contratos, negociación o representación."],
    ["04", "Seguimiento", "Estado del asunto y próximos pasos."],
  ],
  en: [
    ["01", "Diagnosis", "Objective, context and risks."],
    ["02", "Strategy", "Options, scope, fees and timing."],
    ["03", "Execution", "Filings, contracts, negotiation or representation."],
    ["04", "Follow-up", "Status of the matter and next steps."],
  ],
} as const;

const diffs = {
  es: [
    ["Especialización", "Propiedad intelectual y derecho de los negocios"],
    ["Alcance", "Asesoría nacional e internacional"],
    ["Atención", "Servicio personalizado"],
    ["Enfoque", "Preventivo, estratégico y contencioso"],
  ],
  en: [
    ["Focus", "Intellectual property and business law"],
    ["Reach", "Advice in Colombia and abroad"],
    ["Attention", "A personal service"],
    ["Approach", "Preventive, strategic and contentious"],
  ],
} as const;

const credentials: Record<"es" | "en", Record<string, string>> = {
  es: {
    "helena-novoa": "Propiedad intelectual · Superintendencia de Industria y Comercio",
    "juan-pablo-uribe-prada": "Universidad Externado de Colombia · Universidad de los Andes",
  },
  en: {
    "helena-novoa": "Intellectual property · Superintendence of Industry and Commerce",
    "juan-pablo-uribe-prada": "Universidad Externado de Colombia · Universidad de los Andes",
  },
};

export function HomeSections({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const people = listExperts(locale);
  const insights = listInsights(locale);
  const featured = insights[0];
  const rest = insights.slice(1, 4);

  return (
    <>
      <section className="nabla-field bg-[#151515] text-[#faf9f6]">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-10 lg:py-28">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">
              {en ? "How we work" : "Cómo trabajamos"}
            </p>
            <h2 className="mt-4 font-heading text-[2.75rem] font-bold uppercase leading-[0.95] sm:text-5xl lg:text-[3.5rem]">
              {en ? "First I think," : "Primero pienso,"}
              <br />
              {en ? "then I protect." : "luego protejo."}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
              {en
                ? "Protect marks, innovation and content. Structure companies and contracts. Defend assets and market position."
                : "Protegemos marcas, innovación y contenidos. Estructuramos sociedades y contratos. Defendemos activos y posición en el mercado."}
            </p>
          </div>
          <ol className="grid gap-8 sm:grid-cols-2">
            {(en ? steps.en : steps.es).map(([n, title, text]) => (
              <li key={n} className="border-t border-white/15 pt-4">
                <p className="font-heading text-3xl text-white/35">{n}</p>
                <h3 className="mt-2 font-heading text-2xl uppercase">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
                {en ? "Practice" : "Práctica"}
              </p>
              <h2 className="mt-4 max-w-3xl font-heading text-[2.75rem] font-bold uppercase leading-[0.95] sm:text-5xl lg:text-[3.5rem]">
                {en ? "Six services" : "Seis servicios"}
              </h2>
            </div>
            <Nabla className="mb-2 hidden size-10 text-primary sm:block" />
          </div>
          <Reveal>
            <div className="mt-14">
              <BrochureGrid locale={locale} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#eae6df]">
        <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
            {en ? "The firm" : "La firma"}
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-[0.95] sm:text-6xl">
            {en ? "Who is behind the work" : "Quién está detrás"}
          </h2>
          <ul className="mt-14 space-y-16">
            {people.map((person, index) => (
              <li
                key={person.slug}
                className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
              >
                <LocaleLink
                  href={`/equipo/${person.slug}`}
                  locale={locale}
                  className={index % 2 === 1 ? "lg:order-2" : ""}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#eae6df]">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      className="object-contain object-center"
                      sizes="(min-width: 1024px) 36vw, 100vw"
                    />
                  </div>
                </LocaleLink>
                <div>
                  <h3 className="font-heading text-4xl font-semibold uppercase tracking-wide">
                    {person.name}
                  </h3>
                  <p className="mt-3 text-[15px] uppercase tracking-[0.12em] text-[#858585]">
                    {person.role}
                  </p>
                  <p className="mt-1 text-[17px]">{person.practice}</p>
                  {credentials[en ? "en" : "es"][person.slug] ? (
                    <p className="mt-2 text-[15px] text-[#151515]/70">
                      {credentials[en ? "en" : "es"][person.slug]}
                    </p>
                  ) : null}
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#151515]/75">
                    {person.teaser}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-6">
                    <LocaleLink
                      href={`/equipo/${person.slug}`}
                      locale={locale}
                      className="cta-link cta-link-red"
                    >
                      {en ? "Full profile" : "Perfil completo"}
                    </LocaleLink>
                    {person.slug === "helena-novoa" ? (
                      <a
                        href={brand.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-link cta-link-dark"
                      >
                        LinkedIn
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-20 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10 lg:py-24">
          {(en ? diffs.en : diffs.es).map(([title, text], index) => (
            <div key={title} className="border-t border-black/10 pt-6">
              <p className="font-heading text-3xl text-primary/30">0{index + 1}</p>
              <h3 className="mt-3 font-heading text-2xl uppercase">{title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[#858585]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {featured ? (
        <section className="bg-[#eae6df]">
          <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
              Gradiente Insights
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-[0.95] sm:text-6xl">
              {en ? "A reading, not a feed" : "Una lectura, no un blog"}
            </h2>
            <LocaleLink
              href={`/insight/${featured.slug}`}
              locale={locale}
              className="group mt-12 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-white">
                <Image
                  src={featured.image}
                  alt=""
                  fill
                  className="photo-grade object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[0.16em] text-[#858585]">
                  {featured.kicker} · {featured.dateLabel} · {featured.readingMinutes} min
                </p>
                <h3 className="mt-3 font-heading text-3xl font-semibold uppercase leading-tight group-hover:text-primary sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-4 text-[16px] leading-relaxed text-[#151515]/75">
                  {featured.summary}
                </p>
              </div>
            </LocaleLink>
            <ul className="mt-12 grid gap-8 md:grid-cols-3">
              {rest.map((item) => (
                <li key={item.slug}>
                  <LocaleLink href={`/insight/${item.slug}`} locale={locale} className="group block">
                    <p className="text-[12px] uppercase tracking-[0.16em] text-[#858585]">
                      {item.kicker}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl uppercase leading-snug group-hover:text-primary">
                      {item.title}
                    </h3>
                  </LocaleLink>
                </li>
              ))}
            </ul>
            <LocaleLink href="/insight" locale={locale} className="cta-link cta-link-red mt-10">
              {en ? "All insights" : "Todo Insight"}
            </LocaleLink>
          </div>
        </section>
      ) : null}

      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-24">
          <div>
            <p className="font-heading text-7xl text-white/20" aria-hidden>
              ∇
            </p>
            <h2 className="mt-2 max-w-xl font-heading text-4xl font-bold uppercase leading-[0.95] sm:text-6xl">
              {en ? "Let’s talk about your business." : "Hablemos de tu negocio."}
            </h2>
          </div>
          <a
            href={brand.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex border-white text-white hover:bg-white hover:text-primary"
          >
            {en ? "Book a consultation" : "Agenda una consulta"}
          </a>
        </div>
      </section>
    </>
  );
}
