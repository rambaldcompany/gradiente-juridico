import { Hero } from "@/components/hero";
import { HomeSections } from "@/components/home-sections";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";
import { prefixHref } from "@/lib/locale";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMeta({
    title: t.homeMetaTitle,
    description: t.homeMetaDesc,
    path: prefixHref("/", locale),
  });
}

export default async function Home() {
  const locale = await getLocale();
  return (
    <main className="overflow-x-hidden bg-[#faf9f6]">
      <Hero locale={locale} />
      <HomeSections locale={locale} />
    </main>
  );
}
