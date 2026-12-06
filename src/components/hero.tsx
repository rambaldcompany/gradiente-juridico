import Image from "next/image";
import { images, brand } from "@/lib/data";
import { prefixHref, type Locale } from "@/lib/locale";

export function Hero({ locale = "es" }: { locale?: Locale }) {
  const en = locale === "en";
  return (
    <section className="hero-section bg-[#faf9f6] text-[#151515]">
      <div className="hero-frame">
        <div className="hero-copy">
          <span
            aria-hidden
            className="mb-4 block font-heading text-5xl leading-none text-primary/25"
          >
            ∇
          </span>
          <p className="max-w-full text-[12px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
            {en
              ? "Intellectual property & business law"
              : "Propiedad intelectual y derecho de los negocios"}
          </p>
          <h1 className="hero-title mt-5 font-heading font-bold uppercase leading-[0.9] tracking-tight">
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
        <div className="hero-photo">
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
