import { useEffect, useRef, useState } from 'react';
import LeadForm, { LEAD_SENT_KEY } from './LeadForm';

// Shows the estimate form once per visit: a modal on desktop (after a delay or on exit intent),
// and a small card above the mobile call bar (Google penalises full-screen pop-ups on mobile).
const SEEN_KEY = 'dc-popup-seen';
const DELAY_MS = 20000;

const read = (k: string) => { try { return sessionStorage.getItem(k); } catch { return '1'; } };
const write = (k: string) => { try { sessionStorage.setItem(k, '1'); } catch { /* storage blocked */ } };
const typing = () => !!document.activeElement?.matches('input, select, textarea');

export default function LeadPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [card, setCard] = useState(false);

  function openModal() {
    setCard(false);
    write(SEEN_KEY);
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  useEffect(() => {
    if (read(SEEN_KEY) || read(LEAD_SENT_KEY)) return;
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    let done = false;
    const trigger = () => {
      if (done || read(SEEN_KEY) || read(LEAD_SENT_KEY)) return;
      if (typing()) { timer = window.setTimeout(trigger, 15000); return; } // don't interrupt someone filling a form
      done = true;
      if (desktop) openModal();
      else { write(SEEN_KEY); setCard(true); }
    };
    let timer = window.setTimeout(trigger, DELAY_MS);
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0 && !e.relatedTarget) trigger(); };
    if (desktop) document.addEventListener('mouseout', onLeave);
    return () => { window.clearTimeout(timer); document.removeEventListener('mouseout', onLeave); };
  }, []);

  const close = () => dialog.current?.close();

  return (
    <>
      {card && (
        <div role="region" aria-label="Free estimate offer" className="fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-xl bg-night p-4 text-white shadow-2xl ring-1 ring-white/10 lg:hidden">
          <div className="min-w-0 flex-1">
            <p className="font-display text-[20px] font-bold leading-tight">Need roofing work right away?</p>
            <button type="button" onClick={openModal} className="mt-1 font-display text-[17px] font-semibold text-copper-light underline underline-offset-4">
              Get your free estimate
            </button>
          </div>
          <button type="button" onClick={() => setCard(false)} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      )}

      <dialog ref={dialog} aria-labelledby="popup-title" onClick={(e) => { if (e.target === dialog.current) close(); }}
        className="m-auto w-[min(560px,calc(100vw-24px))] max-h-[calc(100svh-24px)] overflow-y-auto rounded-2xl bg-sand p-0 text-ink shadow-2xl backdrop:bg-night-deep/70 backdrop:backdrop-blur-[2px]">
        <div className="relative p-5 sm:p-7">
          <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-night/60 hover:bg-night/5 hover:text-night">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <p className="eyebrow">Free estimate</p>
          <h2 id="popup-title" className="mt-2 pr-10 text-[32px] font-bold sm:text-[38px]">Need roofing work right away?</h2>
          <p className="mt-2 text-[16.5px] text-muted">Send your details and a roofer calls you back within one business hour.</p>
          <div className="mt-5">
            <LeadForm idPrefix="popup" compact bare />
          </div>
        </div>
      </dialog>
    </>
  );
}
