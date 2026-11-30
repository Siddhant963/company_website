import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HREFLANGS, MARKETS, SITE_URL } from '@/lib/markets';

// Only the slugs listed in MARKETS exist; everything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return MARKETS.map((m) => ({ market: m.slug }));
}

const find = (slug: string) => MARKETS.find((m) => m.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ market: string }> }): Promise<Metadata> {
  const m = find((await params).market);
  if (!m) return {};
  const url = `${SITE_URL}/${m.slug}`;
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: url, languages: HREFLANGS },
    openGraph: {
      type: 'website',
      url,
      siteName: 'Siddhya Technology',
      locale: m.ogLocale,
      title: m.title,
      description: m.description,
      images: ['/opengraph-image'],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/opengraph-image'] },
  };
}

export default async function MarketPage({ params }: { params: Promise<{ market: string }> }) {
  const m = find((await params).market);
  if (!m) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: m.title,
    description: m.description,
    url: `${SITE_URL}/${m.slug}`,
    inLanguage: m.hreflang,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: m.country ? { '@type': 'Country', name: m.country } : 'Worldwide',
  };

  return (
    <div lang={m.hreflang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-primary-container">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24 space-y-6">
          <h1 className="font-h1 text-h1-mobile md:text-h1 text-surface-container-lowest leading-tight max-w-3xl">{m.h1}</h1>
          <p className="text-surface-container-lowest/80 text-body-md md:text-body-lg font-body-md max-w-2xl">{m.intro}</p>
          <Link href="/contact" className="inline-block bg-electric-blue text-white px-8 py-3.5 rounded-lg font-bold text-body-md">
            {m.contactLabel}
          </Link>
        </div>
      </section>

      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-16 space-y-16">
        <section>
          <h2 className="font-h3 text-h3 text-primary mb-6">{m.servicesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {m.services.map((s) => (
              <div key={s.name} className="rounded-xl border border-outline-variant p-6">
                <h3 className="font-bold text-primary mb-2">{s.name}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-h3 text-h3 text-primary mb-6">{m.workingHeading}</h2>
          <ul className="list-disc pl-5 space-y-3 font-body-md text-body-md text-on-surface-variant max-w-3xl">
            {m.working.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="font-h3 text-h3 text-primary mb-6">{m.faqHeading}</h2>
          <div className="space-y-6 max-w-3xl">
            {m.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold text-primary mb-1">{f.q}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-primary-container p-10 text-center space-y-6">
          <h2 className="font-h3 text-h3 text-surface-container-lowest">{m.cta}</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-electric-blue text-white px-8 py-3.5 rounded-lg font-bold">{m.contactLabel}</Link>
            <a href="https://wa.me/917746942877" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-3.5 rounded-lg font-bold">
              {m.whatsappLabel}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
