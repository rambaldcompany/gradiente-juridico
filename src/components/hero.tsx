import Image from "next/image";
import { images, brand } from "@/lib/data";
import { prefixHref, type Locale } from "@/lib/locale";

export function Hero({ locale = "es" }: { locale?: Locale }) {
  const en = locale === "en";
  return (
    <section className="bg-[#faf9f6] text-[#151515]">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-36">
        <div className="relative max-w-3xl">
          <span
            aria-hidden
            className="mb-3 block font-heading text-4xl leading-none text-primary/25 lg:absolute lg:-left-2 lg:-top-12 lg:mb-0 lg:text-8xl lg:text-primary/15"
          >
            ∇
          </span>
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
            {en
              ? "Intellectual property & business law"
              : "Propiedad intelectual y derecho de los negocios"}
          </p>
          <h1 className="mt-5 font-heading text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl">
            {en ? (
              <>
                The right
                <br />
                to create.
              </>
            ) : (
              <>
                El derecho
                <br />
                a crear.
              </>
            )}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#151515]/80">
            {en
              ? "We protect what sets your business apart."
              : "Protegemos lo que diferencia a tu negocio."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid inline-flex"
            >
              {en ? "Book a consultation" : "Agenda una consulta"}
            </a>
            <a href={prefixHref("/practica", locale)} className="btn-outline inline-flex">
              {en ? "Explore our services" : "Explora nuestros servicios"}
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-[#eae6df]">
          <Image
            src={images.hero}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
