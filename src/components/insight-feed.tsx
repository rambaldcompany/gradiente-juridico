"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Insight } from "@/lib/insights-shared";
import { INSIGHT_PAGE_SIZE } from "@/lib/insights-shared";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { LocaleLink } from "@/components/language-switch";

export function InsightFeed({
  catalog,
  locale,
}: {
  catalog: Insight[];
  locale: Locale;
}) {
  const t = messages(locale);
  const kickers = [...new Set(catalog.map((item) => item.kicker))];
  const [filter, setFilter] = useState<string>("all");
  const filtered =
    filter === "all" ? catalog : catalog.filter((item) => item.kicker === filter);
  const [visible, setVisible] = useState(INSIGHT_PAGE_SIZE);
  const loading = false;
  const hasMore = visible < filtered.length;
  const items = filtered.slice(0, visible);
  const sentinel = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(() => {
    if (!hasMore) return;
    setVisible((n) => Math.min(n + INSIGHT_PAGE_SIZE, filtered.length));
  }, [filtered.length, hasMore]);

  useEffect(() => {
    const node = sentinel.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore();
      },
      { rootMargin: "480px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <>
      <div className="mx-auto mb-12 flex max-w-[1400px] flex-wrap gap-2 px-4 sm:px-6 lg:px-10">
        <FilterChip active={filter === "all"} onClick={() => { setFilter("all"); setVisible(INSIGHT_PAGE_SIZE); }}>
          {locale === "en" ? "All" : "Todas"}
        </FilterChip>
        {kickers.map((kicker) => (
          <FilterChip
            key={kicker}
            active={filter === kicker}
            onClick={() => { setFilter(kicker); setVisible(INSIGHT_PAGE_SIZE); }}
          >
            {kicker}
          </FilterChip>
        ))}
      </div>
      <div className="mx-auto grid max-w-[1400px] gap-x-8 gap-y-16 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
        {items.map((item) => (
          <LocaleLink
            key={item.slug}
            href={`/insight/${item.slug}`}
            locale={locale}
            className="group block"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={item.image}
                alt=""
                fill
                className="photo-grade object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {item.kicker} · {item.dateLabel} · {item.readingMinutes} min
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold uppercase leading-snug tracking-wide group-hover:text-primary sm:text-3xl">
              {item.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {item.summary}
            </p>
            <span className="cta-link cta-link-red mt-5">{t.readMore}</span>
          </LocaleLink>
        ))}
      </div>
      <div ref={sentinel} className="h-8" />
      {hasMore ? (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={loadMore}
            className="cta-link cta-link-red"
            disabled={loading}
          >
            {t.loadMore}
          </button>
        </div>
      ) : null}
      <p className="sr-only">
        {items.length} / {filtered.length} · page size {INSIGHT_PAGE_SIZE}
      </p>
    </>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "bg-primary px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white"
          : "border border-black/15 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#151515] hover:border-primary hover:text-primary"
      }
    >
      {children}
    </button>
  );
}
