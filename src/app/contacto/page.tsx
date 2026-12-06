import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { brand } from "@/lib/data";
import { getLocale } from "@/lib/locale-server";
import { prefixHref } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata() {
  const locale = await getLocale();
  const en = locale === "en";
  return pageMeta({
    title: en ? "Contact" : "Contacto",
    description: en
      ? "Send a short note. It opens on WhatsApp with the team, or you can write to the firm email."
      : "Escribe una nota breve. Se abre en WhatsApp con el equipo, o puedes usar el correo de la firma.",
    path: prefixHref("/contacto", locale),
  });
}

export default async function ContactoPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <main className="overflow-x-hidden bg-[#faf9f6]">
      <PageHero
        kicker={en ? "Contact" : "Contacto"}
        title={en ? "Write to the firm." : "Escríbele a la firma."}
        description={
          en
            ? "Three fields. The note opens on WhatsApp so the team can answer. There is no separate booking calendar."
            : "Tres campos. La nota se abre en WhatsApp para que el equipo responda. No hay una agenda aparte."
        }
        locale={locale}
      />
      <section id="contenido" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <ContactForm locale={locale} />
          <p className="mt-8 text-[15px] text-[#858585]">
            {brand.phone} · {brand.location}
          </p>
        </div>
      </section>
    </main>
  );
}
