import type { ReactNode } from "react";
import Image from "next/image";
import { ChatCta } from "@/components/chat-cta";
import { Nabla } from "@/components/nabla";
import { brand } from "@/lib/data";
import { CtaLink } from "@/components/cta-link";
import { LocaleLink } from "@/components/language-switch";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";

export function AreaPage({
  locale = "es",
  kicker,
  title,
  description,
  image,
  framework,
  context,
  when,
  process,
  typicalIssues,
  audience,
  includes,
  ctaLabel,
  sidebarExtra,
  relatedKicker,
  related,
  relatedIndexHref,
  relatedIndexLabel,
}: {
  locale?: Locale;
  kicker: string;
  title: string;
  description: string;
  image: string;
  framework: string;
  context: string[];
  when: string[];
  process: string[];
  typicalIssues: string[];
  audience: string;
  includes: string[];
  ctaLabel: string;
  sidebarExtra?: ReactNode;
  relatedKicker: string;
  related: { href: string; title: string; description: string }[];
  relatedIndexHref: string;
  relatedIndexLabel: string;
}) {
  const t = messages(locale);
  return (
    <main className="overflow-x-hidden">
      <section className="bg-[#faf9f6] pt-28 text-[#151515] lg:pt-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-10 lg:py-16">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
              {kicker}
            </p>
            <h1 className="mt-4 max-w-full font-heading text-[clamp(2.4rem,4.5vw,3.75rem)] font-bold uppercase leading-[0.95] tracking-tight">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[#151515]/75">{description}</p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-[#eae6df]">
            <Image
              src={image}
              alt=""
              fill
              className="photo-grade object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
            />
            <span className="absolute right-3 top-3 grid size-9 place-items-center bg-[#151515]/85 text-white">
              <Nabla className="size-5" />
            </span>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {t.inColombia}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {framework}
            </p>

            <h2 className="mt-12 font-heading text-2xl font-semibold uppercase tracking-wide">
              {t.howWeHelp}
            </h2>
            {context.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="mt-4 text-lg leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}

            <h2 className="mt-12 font-heading text-2xl font-semibold uppercase tracking-wide">
              {t.whenItFits}
            </h2>
            <ul className="mt-6 divide-y divide-black/10 border-t border-black/10">
              {when.map((item) => (
                <li key={item} className="py-4 text-[17px] leading-snug">
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-heading text-2xl font-semibold uppercase tracking-wide">
              {t.howWeWork}
            </h2>
            <ol className="mt-6 space-y-4">
              {process.map((item, index) => (
                <li key={item} className="flex gap-4 text-[17px] leading-snug">
                  <span className="shrink-0 text-[13px] font-semibold tracking-[0.14em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 font-heading text-2xl font-semibold uppercase tracking-wide">
              {t.whatUsuallyArrives}
            </h2>
            <ul className="mt-6 divide-y divide-black/10 border-t border-black/10">
              {typicalIssues.map((item) => (
                <li key={item} className="py-4 text-[17px] leading-snug">
                  {item}
                </li>
              ))}
            </ul>

            <article className="mt-12 border-t border-black/10 pt-10">
              <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide">
                {t.forWhom}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {audience}
              </p>
            </article>

            <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
              {t.areaDisclaimer}
            </p>
            <ChatCta variant="red" className="mt-8">
              {ctaLabel}
            </ChatCta>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide">
              {t.whatItCovers}
            </h2>
            <ul className="mt-6 divide-y divide-black/10 border-t border-black/10">
              {includes.map((item) => (
                <li key={item} className="py-4 text-[17px]">
                  {item}
                </li>
              ))}
            </ul>
            {sidebarExtra}
            <CtaLink href={relatedIndexHref} variant="dark" className="mt-10" locale={locale}>
              {relatedIndexLabel}
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {relatedKicker}
          </p>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.href}>
                <LocaleLink href={item.href} locale={locale} className="group block">
                  <h3 className="font-heading text-xl font-semibold uppercase tracking-wide group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-20">
          <h2 className="max-w-xl font-heading text-4xl font-bold uppercase leading-[0.95] sm:text-5xl">
            {locale === "en" ? "Let’s talk about your business." : "Hablemos de tu negocio."}
          </h2>
          <a
            href={brand.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex border-white text-white hover:bg-white hover:text-primary"
          >
            {locale === "en" ? "Book a consultation" : "Agenda una consulta"}
          </a>
        </div>
      </section>
    </main>
  );
}
