import { BrochureGrid } from "@/components/brochure-grid";
import { PageHero } from "@/components/page-hero";
import { LocaleLink } from "@/components/language-switch";
import { listServices } from "@/lib/data";
import { getLocale } from "@/lib/locale-server";
import { prefixHref } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMeta({
    title: t.practice,
    description: t.practiceMetaDesc,
    path: prefixHref("/practica", locale),
  });
}

export default async function PracticaPage() {
  const locale = await getLocale();
  const t = messages(locale);
  const practice = listServices(locale);
  return (
    <main className="overflow-x-hidden">
      <PageHero
        kicker={t.practice}
        title={locale === "en" ? "Six services" : "Seis servicios"}
        description={t.practiceDesc}
        locale={locale}
      />
      <section id="contenido" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <BrochureGrid locale={locale} />
          <h2 className="mt-20 font-heading text-3xl font-semibold uppercase tracking-wide">
            {t.practiceAreas}
          </h2>
          <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {practice.map((service) => (
              <li key={service.slug}>
                <LocaleLink
                  href={`/practica/${service.slug}`}
                  locale={locale}
                  className="text-[17px] hover:text-primary"
                >
                  {service.title}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
