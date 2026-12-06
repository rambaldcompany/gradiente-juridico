import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocaleLink } from "@/components/language-switch";
import { Nabla } from "@/components/nabla";
import { PageHero } from "@/components/page-hero";
import { brand, getService } from "@/lib/data";
import { getBrochure, listBrochure } from "@/lib/brochure";
import { getLocale } from "@/lib/locale-server";
import { prefixHref } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return listBrochure("es").map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const group = getBrochure(slug, locale);
  if (!group) return {};
  return pageMeta({
    title: group.title,
    description: group.lines.join(". "),
    path: prefixHref(`/servicios/${group.slug}`, locale),
    image: group.image,
  });
}

export default async function ServicioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const en = locale === "en";
  const group = getBrochure(slug, locale);
  if (!group) notFound();
  const services = group.serviceSlugs
    .map((serviceSlug) => getService(serviceSlug, locale))
    .filter((service) => service !== undefined);

  return (
    <main className="overflow-x-hidden bg-[#faf9f6]">
      <PageHero
        kicker={en ? "Practice" : "Práctica"}
        title={group.title}
        description={group.lines.join(" · ")}
        locale={locale}
      />
      <section id="contenido" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3 text-primary">
            <Nabla className="size-8" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em]">
              {en ? "What this covers" : "Qué reúne"}
            </p>
          </div>
          <ul className="mt-10 divide-y divide-black/10 border-t border-black/10">
            {services.map((service) => (
              <li key={service.slug} className="py-8">
                <LocaleLink href={`/practica/${service.slug}`} locale={locale} className="group block">
                  <h2 className="font-heading text-3xl font-semibold uppercase tracking-wide group-hover:text-primary">
                    {service.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#858585]">
                    {service.description}
                  </p>
                  <span className="cta-link cta-link-red mt-4">
                    {en ? "Open this area" : "Abrir esta área"}
                  </span>
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-20">
          <h2 className="max-w-xl font-heading text-4xl font-bold uppercase leading-[0.95] sm:text-5xl">
            {en ? "Let’s talk about your business." : "Hablemos de tu negocio."}
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href={brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid inline-flex bg-white text-primary hover:bg-[#faf9f6]"
            >
              {en ? "Book a consultation" : "Agenda una consulta"}
            </a>
            <LocaleLink
              href="/contacto"
              locale={locale}
              className="btn-outline inline-flex border-white text-white hover:bg-white hover:text-primary"
            >
              {en ? "Write to us" : "Escríbenos"}
            </LocaleLink>
          </div>
        </div>
      </section>
    </main>
  );
}
