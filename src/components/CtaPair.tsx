import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — the site-wide rule (29 Nov 2026):
 * BUY on top, FREE TRIAL directly underneath, same width, both always present.
 * Never render a CTA group with only one of the two buttons.
 */
export default function CtaPair({
  dark = false,
  buyLabel = 'BUY NOW',
  trialLabel = 'START MY FREE 24-HOUR TRIAL',
  buyHref,
  className = '',
}: {
  dark?: boolean;
  buyLabel?: string;
  trialLabel?: string;
  buyHref?: string;
  className?: string;
}) {
  return (
    <div className={`flex w-full flex-col gap-3 ${className}`}>
      <a href={buyHref ?? BUY_LINK} className="grad-btn block rounded-full px-6 py-3 text-center text-sm font-bold">
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`block rounded-full border px-6 py-3 text-center text-sm font-bold ${
          dark ? 'border-white/40 text-white hover:bg-white/10' : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
