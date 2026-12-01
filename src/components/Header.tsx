'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="border-b border-white/10 bg-charcoal">
        <div className="relative mx-auto flex max-w-7xl items-center justify-center px-4 py-4">
          <Link href="/" className="flex items-center" aria-label="Yeah! IPTV home">
            <Image src="/logo-yeah.svg" alt="Yeah! IPTV logo" width={220} height={48} className="h-11 w-auto" priority />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="absolute right-4 rounded-full border border-white/30 px-3 py-2 text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        <nav className="mx-auto hidden max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-2 px-4 pb-4 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-semibold tracking-wide ${pathname === n.href ? 'text-brand-light' : 'text-white/80 hover:text-white'}`}
            >
              {n.label}
            </Link>
          ))}
          <a href={BUY_LINK} className="grad-btn rounded-full px-4 py-2 text-sm font-bold">
            BUY NOW
          </a>
          <a href={TRIAL_LINK} className="rounded-full border border-white/40 px-4 py-2 text-sm font-bold text-white">
            FREE TRIAL
          </a>
        </nav>
      </div>
      {open && (
        <nav className="border-b border-white/10 bg-charcoal px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col items-center gap-1">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-white/85">
                {n.label}
              </Link>
            ))}
          </div>
          <div className="mx-auto mt-4 flex w-full max-w-xs flex-col gap-3">
            <a href={BUY_LINK} className="grad-btn block rounded-full px-4 py-3 text-center text-sm font-bold">
              BUY NOW
            </a>
            <a href={TRIAL_LINK} className="block rounded-full border border-white/40 px-4 py-3 text-center text-sm font-bold text-white">
              START MY FREE 24-HOUR TRIAL
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
