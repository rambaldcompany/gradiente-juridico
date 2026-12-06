import Image from "next/image";
import { LocaleLink } from "@/components/language-switch";
import { Nabla } from "@/components/nabla";
import { brochureLabels, listBrochure } from "@/lib/brochure";
import type { Locale } from "@/lib/locale";

export function BrochureGrid({ locale }: { locale: Locale }) {
  const labels = brochureLabels(locale);
  const groups = listBrochure(locale);
  const columns = [groups.filter((item) => item.column === "ip"), groups.filter((item) => item.column === "business")];

  return (
    <div className="grid gap-16 lg:grid-cols-2">
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="space-y-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
            {columnIndex === 0 ? labels.ip : labels.business}
          </p>
          {column.map((group) => (
            <LocaleLink
              key={group.slug}
              href={`/servicios/${group.slug}`}
              locale={locale}
              className="group block border-t border-black/10 pt-6"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#eae6df]">
                <Image
                  src={group.image}
                  alt=""
                  fill
                  className="photo-grade object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <span className="absolute right-3 top-3 grid size-9 place-items-center bg-[#151515]/85 text-white">
                  <Nabla className="size-5" />
                </span>
              </div>
              <p className="mt-5 font-heading text-5xl text-primary/30">{group.number}</p>
              <h3 className="mt-1 font-heading text-[1.7rem] font-semibold uppercase leading-tight tracking-wide group-hover:text-primary sm:text-[2rem]">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-1 text-[16px] leading-relaxed text-[#858585]">
                {group.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <span className="cta-link cta-link-red mt-4">{labels.more}</span>
            </LocaleLink>
          ))}
        </div>
      ))}
    </div>
  );
}
