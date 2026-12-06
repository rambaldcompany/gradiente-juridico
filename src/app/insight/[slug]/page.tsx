import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChatCta } from "@/components/chat-cta";
import { Nabla } from "@/components/nabla";
import { CtaLink } from "@/components/cta-link";
import { LocaleLink } from "@/components/language-switch";
import { listInsights, getInsight } from "@/lib/insights";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return listInsights("es").map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const item = getInsight(slug, locale);
  if (!item) return {};
  return pageMeta({
    title: `${item.title} | Insight`,
    description: item.summary,
    path: locale === "en" ? `/en/insight/${item.slug}` : `/insight/${item.slug}`,
    image: item.image,
    imageAlt: item.title,
    type: "article",
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const item = getInsight(slug, locale);
  if (!item) notFound();

  const others = listInsights(locale).filter((entry) => entry.slug !== item.slug);

  return (
    <main className="overflow-x-hidden">
        <section className="bg-[#eae6df] pt-28 text-[#151515] lg:pt-32">
          <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-10 lg:py-16">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
                Insight · {item.kicker} · {item.dateLabel} · {item.readingMinutes} min
              </p>
              <h1 className="mt-4 max-w-3xl font-heading text-[2.75rem] font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl">
                {item.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-[#151515]/75">{item.summary}</p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-white">
              <Image
                src={item.image}
                alt=""
                fill
                className="photo-grade object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority
              />
              <span className="absolute right-3 top-3 grid size-9 place-items-center bg-[#151515]/85 text-white">
                <Nabla className="size-5" />
              </span>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[760px] px-4 sm:px-6">
            {item.sections.map((block) => (
              <article
                key={block.title}
                className="border-t border-black/10 py-10 first:border-t-0 first:pt-0"
              >
                <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide">
                  {block.title}
                </h2>
                {block.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 text-lg leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}

            <aside className="mt-4 border-t border-black/10 py-10">
              <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide">
                {t.takeaways}
              </h2>
              <ul className="mt-6 divide-y divide-black/10 border-t border-black/10">
                {item.takeaways.map((line) => (
                  <li key={line} className="py-4 text-[17px] leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
            </aside>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.insightDisclaimer}
            </p>
            <ChatCta variant="red" className="mt-8">
              {t.talk}
            </ChatCta>
            <div className="mt-10">
              <CtaLink href="/insight" variant="dark">
                {t.allInsight}
              </CtaLink>
            </div>
          </div>
        </section>

        <section className="border-t border-black/10 bg-white py-16">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {t.moreInsight}
            </p>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {others.slice(0, 3).map((entry) => (
                <li key={entry.slug}>
                  <LocaleLink
                    href={`/insight/${entry.slug}`}
                    locale={locale}
                    className="group block"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {entry.kicker}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-semibold uppercase tracking-wide group-hover:text-primary">
                      {entry.title}
                    </h3>
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
  );
}
