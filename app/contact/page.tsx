import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support 24/7',
  description:
    'Contact Yeah! IPTV on WhatsApp 24/7: +212 604 034 330 or info@yeah-iptv-tv.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://yeah-iptv-tv.com/contact', languages: { en: 'https://yeah-iptv-tv.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
