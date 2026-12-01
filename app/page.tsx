import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair from '@/components/CtaPair';
import { StartGuide } from '@/components/Sections';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Yeah! IPTV | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://yeah-iptv-tv.com/', languages: { en: 'https://yeah-iptv-tv.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};
const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Yeah! IPTV Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://yeah-iptv-tv.com/hero-yeah.jpg',
  brand: { '@type': 'Brand', name: 'Yeah! IPTV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Yeah! IPTV',
  url: 'https://yeah-iptv-tv.com/',
  logo: 'https://yeah-iptv-tv.com/logo-yeah.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@yeah-iptv-tv.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@yeah-iptv-tv.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

const BENTO = [
  { t: 'Premium sports & PPV', d: 'NFL Sunday games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.', wide: true },
  { t: 'True 4K & 8K', d: 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.', wide: false },
  { t: 'No card details needed', d: 'Start the free trial with no payment information. Try it free, no risk, no card, no pressure.', wide: false },
  { t: 'Refund within 7 days if it does not work', d: 'If the service does not work and our support cannot fix it, ask for a refund within 7 days of purchase.', wide: false },
  { t: 'WhatsApp support', d: 'A real person answers on WhatsApp, including free remote installation.', wide: false },
  { t: 'Cancel anytime', d: 'No lock-in. Your plan ends when you say so.', wide: false },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />

      {/* CENTERED HERO — headline, copy and CTAs centered, image below, full-width */}
      <section className="relative overflow-hidden bg-charcoal">
        <Particles />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 text-center sm:pt-20">
          <p className="text-xs font-bold tracking-[0.3em] text-brand-light sm:text-sm">MORE THAN 185,000+ STREAMS</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl">
            Yeah! Every game, <span className="grad-text">every show, live</span> — in 4K &amp; 8K
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription.
          </p>
          <CtaPair dark className="mx-auto mt-8 max-w-sm" buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
          <p className="mt-4 text-sm text-white/60">✓ No card details needed &nbsp;•&nbsp; ✓ Refund within 7 days if it does not work &nbsp;•&nbsp; ✓ WhatsApp support &nbsp;•&nbsp; ✓ Cancel anytime</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4">
            <Counter value={57000} suffix="+" label="Live channels" />
            <Counter value={185000} suffix="+" label="Movies &amp; series" />
            <Counter value={49000} suffix="+" label="Series in the library" />
            <Counter value={24} suffix="h" label="Free trial, no card" />
          </div>
          <div className="relative mx-auto mt-10 overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/hero-yeah.jpg"
              alt="Yeah! IPTV — 4K sports and movies at home"
              width={1600}
              height={900}
              className="kenburns w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* TONIGHT ON TV — horizontal strip */}
      <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Tonight on TV">
        <p className="text-center text-xs font-bold tracking-[0.25em] text-brand-dark">TONIGHT ON TV</p>
        <h2 className="mt-2 text-center text-2xl font-bold text-slate-900">What to watch tonight</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TONIGHT.map((t) => (
            <div key={t.ch + t.time} className="card p-5 text-center">
              <p className="font-display text-lg font-bold text-brand-dark">{t.time}</p>
              <p className="mt-1 text-base font-bold text-slate-900">{t.ch}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">{t.show}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-slate-500">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
      </section>

      {/* CHANNELS STRIP */}
      <section className="overflow-hidden border-y border-slate-200 py-4" aria-label="Channels">
        <div className="marquee-track gap-8">
          {[...CHANNELS, ...CHANNELS].map((c, i) => (
            <span key={i} className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">{c}</span>
          ))}
        </div>
      </section>

      {/* FEATURES — BENTO GRID */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-brand-dark">WHY YEAH! IPTV</p>
        <h2 className="mt-2 text-center text-3xl font-bold leading-snug text-slate-900 sm:text-4xl">Everything you need to say yeah</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center leading-relaxed text-slate-500">Live TV, sport, films and series in one subscription — with a free trial first, so you can see it with your own eyes before you pay anything.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENTO.map((f) => (
            <div key={f.t} className={`card p-6 ${f.wide ? 'sm:col-span-2 lg:col-span-2' : ''}`}>
              <h3 className="text-lg font-bold leading-snug text-slate-900">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.d}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-sm">
          <CtaPair />
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-brand-dark">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold leading-snug text-slate-900">Try it free. <span className="grad-text">Pay only when you are convinced.</span></h2>
        <p className="mt-2 text-center leading-relaxed text-slate-500">Pick a plan — every card has Buy Now above the free trial. Both open WhatsApp.</p>
        <div className="mt-8"><PricingSection /></div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <StartGuide />
      </section>

      {/* LATEST GUIDES */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-brand-dark">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center text-3xl font-bold leading-snug text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-center leading-relaxed text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="text-center text-3xl font-bold leading-snug text-slate-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold leading-relaxed text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-sm">
          <CtaPair />
        </div>
      </section>
    </>
  );
}
