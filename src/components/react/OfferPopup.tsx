import { useEffect, useRef, useState } from 'react';
import LeadForm, { LEAD_SENT_KEY } from './LeadForm';
import { site } from '../../data/site';

// Home page offer pop-up. Shows 3 seconds after every page load until the offer ends.
// Desktop: modal. Mobile: a small card above the call bar (Google penalises full-screen
// pop-ups on mobile); tapping it opens the same modal.
const DELAY_MS = 3000;
const { offer } = site;
const END = Date.parse(offer.ends);
const OFFER_LINE = `${offer.percent}% OFF (code ${offer.code})`;

const typing = () => !!document.activeElement?.matches('input, select, textarea');
function track(event: string, data: Record<string, unknown> = {}) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') w.gtag('event', event, { offer: offer.code, ...data });
}

function timeLeft(now: number) {
  const s = Math.max(0, Math.floor((END - now) / 1000));
  return [
    [Math.floor(s / 86400), 'Days'],
    [Math.floor((s % 86400) / 3600), 'Hrs'],
    [Math.floor((s % 3600) / 60), 'Min'],
    [s % 60, 'Sec'],
  ] as const;
}
const two = (n: number) => String(n).padStart(2, '0');

// 24-point starburst seal, drawn once.
const SEAL = Array.from({ length: 48 }, (_, i) => {
  const r = i % 2 ? 91 : 100;
  const a = (Math.PI * i) / 24;
  return `${(100 + r * Math.sin(a)).toFixed(1)},${(100 - r * Math.cos(a)).toFixed(1)}`;
}).join(' ');

function Crown({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 22" className={className} fill="currentColor" aria-hidden="true">
      <path d="M2 6l7 6 7-11 7 11 7-6-3 12H5z" />
      <rect x="5" y="19" width="22" height="3" rx="1" />
    </svg>
  );
}

function Seal({ small = false }: { small?: boolean }) {
  return (
    <div className={`relative shrink-0 ${small ? 'h-[66px] w-[66px]' : 'h-[132px] w-[132px] animate-seal-in lg:h-[232px] lg:w-[232px]'}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]" aria-hidden="true">
        <defs>
          <linearGradient id={small ? 'seal-g-sm' : 'seal-g'} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F4BE8D" />
            <stop offset="0.45" stopColor="#C9692C" />
            <stop offset="1" stopColor="#7E3B12" />
          </linearGradient>
        </defs>
        <polygon points={SEAL} fill={`url(#${small ? 'seal-g-sm' : 'seal-g'})`} />
        <circle cx="100" cy="100" r="78" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="3 4" />
      </svg>
      {!small && (
        <div className="absolute inset-[11%] overflow-hidden rounded-full" aria-hidden="true">
          <span className="absolute -inset-y-4 left-0 w-1/4 animate-seal-shine bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </div>
      )}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white [text-shadow:0_2px_6px_rgba(80,30,5,0.45)]">
        {small ? (
          <>
            <span className="font-display text-[25px] font-bold leading-none">{offer.percent}%</span>
            <span className="font-display text-[12px] font-bold tracking-[0.14em]">OFF</span>
          </>
        ) : (
          <>
            <Crown className="h-3.5 w-5 lg:h-6 lg:w-9" />
            <span className="mt-0.5 font-display text-[11px] font-semibold uppercase tracking-[0.24em] lg:mt-1 lg:text-[15px]">Save</span>
            <span className="font-display text-[44px] font-bold leading-[0.85] lg:text-[80px]">{offer.percent}%</span>
            <span className="font-display text-[17px] font-bold leading-none tracking-[0.16em] lg:text-[30px]">OFF</span>
            <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.06em] lg:mt-1.5 lg:text-[12.5px] lg:tracking-[0.12em]">Up to {offer.max}</span>
          </>
        )}
      </div>
    </div>
  );
}

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
);
const Check = () => (
  <svg viewBox="0 0 20 20" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-copper-light" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>
);

export default function OfferPopup({ image }: { image: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [card, setCard] = useState(false);
  const [ticking, setTicking] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [copied, setCopied] = useState(false);

  function openModal() {
    setCard(false);
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  useEffect(() => {
    if (Date.now() >= END) return;
    try { if (sessionStorage.getItem(LEAD_SENT_KEY)) return; } catch { /* storage blocked */ }
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    let timer = 0;
    const show = () => {
      if (typing()) { timer = window.setTimeout(show, DELAY_MS); return; } // don't interrupt someone filling a form
      setNow(Date.now());
      setTicking(true);
      if (desktop) openModal();
      else setCard(true);
      track('popup_view', { device: desktop ? 'desktop' : 'mobile' });
    };
    timer = window.setTimeout(show, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ticking) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [ticking]);

  const close = () => dialog.current?.close();
  async function copyCode() {
    try { await navigator.clipboard.writeText(offer.code); } catch { /* clipboard blocked: the code is still visible */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const left = timeLeft(now);
  const terms = `${offer.percent}% off roof replacement or repair, up to ${offer.max}. New customers only, one per home. Book by ${offer.endsLabel.replace(/ /g, ' ')}.`;

  return (
    <>
      {card && (
        <div role="region" aria-label={`${offer.percent}% off offer`}
          className="fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-40 flex animate-rise-in items-center gap-3 overflow-hidden rounded-2xl bg-night p-3 pr-2 text-white shadow-2xl ring-1 ring-copper/40 lg:hidden">
          <button type="button" onClick={() => { track('popup_open'); openModal(); }} className="flex min-w-0 flex-1 items-center gap-3 text-left">
            <Seal small />
            <span className="min-w-0">
              <span className="block font-display text-[19px] font-bold leading-tight">{offer.percent}% off your roof</span>
              <span className="block text-[13.5px] text-white/75">Ends in {left[0][0]}d {two(left[1][0])}h {two(left[2][0])}m {two(left[3][0])}s</span>
              <span className="mt-0.5 block font-display text-[16px] font-semibold text-copper-light underline underline-offset-4">Claim my {offer.percent}% off</span>
            </span>
          </button>
          <button type="button" onClick={() => { setCard(false); track('popup_close'); }} aria-label="Close offer" className="flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full text-white/70 hover:bg-white/10 hover:text-white">
            <CloseIcon />
          </button>
        </div>
      )}

      <dialog ref={dialog} aria-labelledby="offer-title" onClose={() => track('popup_close')} onClick={(e) => { if (e.target === dialog.current) close(); }}
        className="m-auto w-[min(960px,calc(100vw-24px))] max-h-[calc(100svh-24px)] overflow-y-auto rounded-2xl bg-white p-0 text-ink shadow-[0_30px_80px_rgba(15,23,41,0.55)] backdrop:bg-night-deep/75 backdrop:backdrop-blur-[3px] open:animate-pop-in">
        <div className="grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          {/* Photo panel: banner on mobile, full-height column on desktop */}
          <div className="relative overflow-hidden bg-night text-white">
            <img src={image} alt="" width={760} height={507} decoding="async" className="absolute inset-0 h-full w-full object-cover object-[78%_45%] lg:object-[88%_50%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-night-deep via-night-deep/70 to-night/30 lg:via-night-deep/25 lg:to-night/45" aria-hidden="true" />
            <div className="relative flex h-full items-center gap-5 px-5 py-5 lg:flex-col lg:items-start lg:justify-start lg:gap-5 lg:p-8">
              <p className="hidden items-center gap-2 font-display text-[15px] font-semibold uppercase tracking-[0.16em] text-white/90 lg:flex">
                <Crown className="h-3.5 w-5 text-copper-light" />{site.name}
              </p>
              <div className="lg:self-center"><Seal /></div>
              <div className="min-w-0 pr-9 lg:hidden">
                <p className="font-display text-[14px] font-semibold uppercase tracking-[0.16em] text-copper-light">{offer.name}</p>
                <p className="mt-1 text-[15px] leading-snug text-white/85">Save up to {offer.max} on your roof. Ends {offer.endsLabel}.</p>
              </div>
              <ul className="mt-auto hidden space-y-2 text-[15.5px] leading-snug text-white/90 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)] lg:block">
                <li className="flex gap-2.5"><Check />Licensed Arizona roofer, {site.roc}</li>
                <li className="flex gap-2.5"><Check />{site.warrantyYears}-year workmanship warranty</li>
                <li className="flex gap-2.5"><Check />{site.yearsExperience} years of roofing experience</li>
              </ul>
            </div>
          </div>

          {/* Offer + form */}
          <div className="relative p-5 sm:p-7 lg:py-6">
            <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 z-10 hidden h-11 w-11 items-center justify-center rounded-full text-night/60 hover:bg-night/5 hover:text-night lg:flex">
              <CloseIcon />
            </button>
            <p className="eyebrow hidden lg:block">{offer.name} · Ends {offer.endsLabel}</p>
            <h2 id="offer-title" className="pr-8 text-[30px] font-bold sm:text-[36px] lg:mt-1.5">Get {offer.percent}% off your new roof or repair</h2>
            <p className="mt-1.5 text-[16px] leading-snug text-muted">Book your free estimate before {offer.endsLabel} and save up to {offer.max}. We call back within one business hour.</p>

            <div className="mt-4 flex flex-wrap items-stretch gap-3">
              <div className="flex-1" role="timer" aria-label={`Offer ends in ${left[0][0]} days, ${left[1][0]} hours`}>
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-muted" aria-hidden="true">Offer ends in</p>
                <div className="mt-1 flex gap-1.5" aria-hidden="true">
                  {left.map(([n, label]) => (
                    <div key={label} className="w-[58px] rounded-lg bg-night py-1.5 text-center text-white shadow-[inset_0_-3px_0_rgba(201,105,44,0.9)]">
                      <span className="block font-display text-[26px] font-bold leading-none tabular-nums">{two(n)}</span>
                      <span className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/65">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-muted">Your code</p>
                <button type="button" onClick={copyCode} className="mt-1 flex h-[54px] items-center gap-3 rounded-lg border-2 border-dashed border-copper bg-sand px-4 text-left hover:bg-sand-deep">
                  <span className="font-display text-[24px] font-bold tracking-[0.1em] text-night">{offer.code}</span>
                  <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-copper-dark" aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="mt-4">
              <LeadForm idPrefix="offer" compact bare offer={OFFER_LINE} submitLabel={`Claim My ${offer.percent}% Off`} onSent={() => track('popup_claim')} />
            </div>
            <p className="mt-1 text-center text-[12.5px] leading-snug text-muted">{terms}</p>
            <button type="button" onClick={close} className="mx-auto mt-2 block text-[14px] font-medium text-muted underline underline-offset-4 hover:text-night">No thanks, maybe later</button>
          </div>
        </div>
        {/* Mobile close button sits on the photo banner */}
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-night-deep/40 text-white hover:bg-night-deep/70 lg:hidden">
          <CloseIcon />
        </button>
      </dialog>
    </>
  );
}
