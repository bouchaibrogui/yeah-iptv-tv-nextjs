import Image from 'next/image';
import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 text-center">
        <Image src="/logo-yeah.svg" alt="Yeah! IPTV logo" width={220} height={48} className="mx-auto h-11 w-auto" loading="lazy" />
        <h2 className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">Try it free. Pay only when you are 100% convinced.</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/70">24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.</p>
        <CtaPair dark className="mx-auto mt-6 max-w-sm" />
        <p className="mt-3 text-xs text-white/50">Buy now, or try it free for 24 hours first — both are one click on WhatsApp.</p>
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm leading-relaxed text-white/70">
            Yeah! IPTV review and setup guide — a premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-bold text-brand-light">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link href="/about" className="hover:text-white">About Yeah! IPTV</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="text-sm font-bold text-brand-light">Support</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="hover:text-white">24h free trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/install" className="hover:text-white">Installation guide</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K Media TV</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold text-brand-light">Contact us</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><a href={TRIAL_LINK} className="hover:text-white">WhatsApp 24/7 — free trial</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs leading-relaxed text-white/50">
        © 2026 Yeah! IPTV. All rights reserved. Not affiliated with Yeah! IPTV — an independent review and setup guide. <Link href="/disclaimer" className="font-semibold text-white/70 hover:text-white">Disclaimer</Link>
      </div>
    </footer>
  );
}
