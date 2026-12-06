import type { Locale } from "@/lib/locale";
import { insightRecords, type InsightRecord } from "@/lib/insights-data";
import { newsletterRecords } from "@/lib/insights-newsletter";
import {
  INSIGHT_PAGE_SIZE,
  type Insight,
  type Text,
} from "@/lib/insights-shared";

export type { Insight };
export { INSIGHT_PAGE_SIZE };

function wordCount(parts: string[]) {
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

function localizeInsight(record: InsightRecord, locale: Locale): Insight {
  const t = (value: Text) => value[locale] || value.es;
  const sections = record.sections.map((section) => ({
    title: t(section.title),
    paragraphs: section.paragraphs.map((p) => t(p)),
  }));
  const takeaways = record.takeaways.map((item) => t(item));
  const minutes = Math.max(
    1,
    Math.round(
      wordCount([
        t(record.title),
        t(record.summary),
        ...sections.flatMap((section) => [section.title, ...section.paragraphs]),
        ...takeaways,
      ]) / 200
    )
  );
  return {
    slug: record.slug,
    publishedAt: record.publishedAt,
    image: record.image,
    kicker: t(record.kicker),
    title: t(record.title),
    summary: t(record.summary),
    dateLabel: t(record.dateLabel),
    readingMinutes: minutes,
    sections,
    takeaways,
  };
}

const sortedRecords = [...newsletterRecords, ...insightRecords].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt)
);

export function listInsights(locale: Locale): Insight[] {
  return sortedRecords.map((record) => localizeInsight(record, locale));
}

export function getInsight(slug: string, locale: Locale) {
  const record = sortedRecords.find((item) => item.slug === slug);
  return record ? localizeInsight(record, locale) : undefined;
}
