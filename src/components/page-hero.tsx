import { CtaLink } from "@/components/cta-link";
import { Nabla } from "@/components/nabla";
import type { Locale } from "@/lib/locale";

export function PageHero({
  kicker,
  title,
  description,
  locale = "es",
}: {
  kicker: string;
  title: string;
  description: string;
  locale?: Locale;
}) {
  return (
    <section className="bg-[#faf9f6] pt-28 text-[#151515] lg:pt-32">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <Nabla className="size-10 text-primary" />
        <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
          {kicker}
        </p>
        <h1 className="mt-4 max-w-4xl font-heading text-[2.75rem] font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[#151515]/75">{description}</p>
        <div className="mt-8">
          <CtaLink href="#contenido" variant="dark" locale={locale}>
            {locale === "en" ? "Explore" : "Explorar"}
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
