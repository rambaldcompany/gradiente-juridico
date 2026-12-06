import Image from "next/image";
import { ChatCta } from "@/components/chat-cta";
import { CtaLink } from "@/components/cta-link";
import { LocaleLink } from "@/components/language-switch";
import { Reveal } from "@/components/reveal";
import { listServices } from "@/lib/data";
import { getLocale } from "@/lib/locale-server";
import { prefixHref } from "@/lib/locale";
import { listOffices } from "@/lib/locations";
import { messages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMeta({
    title: t.locations,
    description: t.locationsMetaDesc,
    path: prefixHref("/ubicaciones", locale),
  });
}

export default async function UbicacionesPage() {
  const locale = await getLocale();
  const t = messages(locale);
  const office = listOffices(locale)[0];
  const practice = listServices(locale);

  return (
    <>
      <main className="overflow-x-hidden">
        <section className="bg-[#faf9f6] pt-28 text-[#151515] lg:pt-32">
          <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-10 lg:py-16">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
                {office.region} · {office.kicker}
              </p>
              <h1 className="mt-4 font-heading text-5xl font-bold uppercase leading-[0.9] tracking-tight sm:text-7xl">
                {office.headline}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-[#151515]/75">{office.intro}</p>
              <div className="mt-8">
                <ChatCta variant="red">{t.letsTalk}</ChatCta>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#eae6df]">
              <Image
                src={office.image}
                alt=""
                fill
                priority
                className="photo-grade object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </section>

        <section id="contenido" className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[800px] px-4 sm:px-6">
            <h2 className="font-heading text-3xl font-semibold uppercase tracking-wide">
              {t.howWeOperate}
            </h2>
            {office.overview.map((paragraph) => (
              <p
                key={paragraph.slice(0, 28)}
                className="mt-6 text-lg leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="border-t border-black/10 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {t.attention}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold uppercase tracking-wide sm:text-4xl">
              {t.inPersonOnline}
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {office.modes.map((mode, index) => (
                <Reveal key={mode.title} delay={index * 80}>
                  <p className="text-[13px] font-semibold tracking-[0.14em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-heading text-2xl font-semibold uppercase tracking-wide">
                    {mode.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    {mode.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f6] py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
            {office.coverage.map((item) => (
              <div key={item.title}>
                <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide sm:text-3xl">
                  {item.title}
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {t.fromThisOffice}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold uppercase tracking-wide">
              {t.practiceAreas}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {practice.map((service) => (
                <li key={service.slug}>
                  <LocaleLink
                    href={`/practica/${service.slug}`}
                    locale={locale}
                    className="block border-t border-black/10 pt-4 text-[17px] hover:text-primary"
                  >
                    {service.title}
                  </LocaleLink>
                </li>
              ))}
            </ul>
            <CtaLink href="/practica" variant="red" className="mt-10" locale={locale}>
              {t.seePractice}
            </CtaLink>
          </div>
        </section>

        <section className="bg-primary">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-10">
            <p className="max-w-2xl font-heading text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
              {t.tellUsAsset}
            </p>
            <ChatCta className="shrink-0">{t.letsTalk}</ChatCta>
          </div>
        </section>
      </main>
    </>
  );
}
