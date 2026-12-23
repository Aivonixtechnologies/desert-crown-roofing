import { useState, type FormEvent } from 'react';
import { site, services, cityPages } from '../../data/site';

type Props = {
  idPrefix: string;
  heading?: string;
  compact?: boolean;
  defaultService?: string; // service slug to pre-select
  defaultLocation?: string; // city name to pre-select
  bare?: boolean; // no card or heading, for use inside the pop-up
  offer?: string; // promo attached to the lead email, e.g. "15% OFF (code CROWN15)"
  submitLabel?: string;
  onSent?: () => void;
};

const OTHER_CITY = 'Other Arizona city';
const NOT_SURE = 'Not sure yet';
const locations = [...cityPages.map((c) => c.city), OTHER_CITY];
const serviceNames = [...services.map((s) => s.title), NOT_SURE];

const live = !!site.emailjs.serviceId;
export const LEAD_SENT_KEY = 'dc-lead-sent';

function formatPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

// Sends a GA4 event through the Google tag (defined in Base.astro when googleTagId is set).
function track(event: string, data: Record<string, unknown>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') w.gtag('event', event, data);
}

type Errors = { first?: string; phone?: string; email?: string; location?: string; service?: string; send?: string };

export default function LeadForm({ idPrefix, heading = 'Get your free estimate', compact = false, defaultService, defaultLocation, bare = false, offer, submitLabel = 'Get My Free Estimate', onSent }: Props) {
  const preService = services.find((s) => s.slug === defaultService)?.title ?? '';
  const preLocation = defaultLocation && locations.includes(defaultLocation) ? defaultLocation : '';
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState(preLocation);
  const [service, setService] = useState(preService);
  const [message, setMessage] = useState('');
  const [hp, setHp] = useState(''); // honeypot
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  function markSent() {
    try { sessionStorage.setItem(LEAD_SENT_KEY, '1'); } catch { /* storage blocked */ }
    setStatus('sent');
    onSent?.();
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!first.trim()) next.first = 'Enter your first name.';
    if (phone.replace(/\D/g, '').length !== 10) next.phone = 'Enter a 10-digit phone number.';
    if (email.trim() && !isEmail(email.trim())) next.email = 'Check your email address, or leave it blank.';
    if (!location) next.location = 'Choose your city.';
    if (!service) next.service = 'Choose the service you need.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const page = window.location.pathname;
    // Bots fill the hidden field: show success but send nothing, so they don't use up the email quota.
    if (!live || hp) {
      markSent();
      return;
    }
    setStatus('sending');
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = [...params].filter(([k]) => k.startsWith('utm_') || k === 'gclid').map(([k, v]) => `${k}=${v}`).join(', ');
      const { serviceId, templateId, publicKey } = site.emailjs;
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            first_name: first.trim(),
            last_name: last.trim() || '-',
            phone,
            email: email.trim() || 'Not given',
            reply_to: email.trim() || site.email,
            location,
            service,
            message: (offer ? `[Offer: ${offer}] ` : '') + (message.trim() || 'No message'),
            offer: offer || 'None',
            page: window.location.origin + page,
            referrer: document.referrer || 'Direct visit',
            utm: utm || 'None',
            submitted_at: new Date().toLocaleString('en-US', { timeZone: 'America/Phoenix', dateStyle: 'medium', timeStyle: 'short' }),
          },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track('generate_lead', { form: idPrefix, service, location, page, ...(offer ? { offer } : {}) });
      markSent();
    } catch {
      setStatus('idle');
      setErrors({ send: `Sorry, that didn't go through. Please call us at ${site.phone}.` });
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-xl bg-white p-7 text-ink shadow-2xl ring-1 ring-black/5" role="status">
        <p className="font-display text-[28px] font-bold leading-tight text-night">Request received</p>
        <p className="mt-3 text-[16px] text-muted">
          Thanks{first.trim() ? `, ${first.trim()}` : ''}. A roofing specialist will call {phone} within one business hour to set up your free estimate.
        </p>
        {offer && <p className="mt-3 rounded-md bg-sand px-3 py-2 text-[15px] font-medium text-night">Your {offer} is saved with this request.</p>}
        {!live && (
          <p className="mt-4 rounded-md bg-sand px-3 py-2 text-[13.5px] text-muted">
            Preview note: on the live site this request is emailed to the office instantly.
          </p>
        )}
      </div>
    );
  }

  const pad = compact ? 'py-2.5' : 'py-3';
  const box = (bad?: string) =>
    `block w-full rounded-md border bg-white px-3.5 ${pad} text-[16.5px] text-ink placeholder:text-[#6B7180] focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/30 ${bad ? 'border-alert' : 'border-line'}`;
  const select = (bad?: string, empty?: boolean) =>
    `${box(bad)} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2317223A'%3E%3Cpath d='M5 7l5 6 5-6z'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_8px_center] bg-no-repeat !pr-7 ${empty ? '!text-[#6B7180]' : ''}`;
  const id = (f: string) => `${idPrefix}-${f}`;
  const err = (f: keyof Errors) => (errors[f] ? id(`${f}-err`) : undefined);
  const errorList = (['first', 'phone', 'email', 'location', 'service', 'send'] as const).filter((k) => errors[k]);

  return (
    <form onSubmit={submit} noValidate className={bare ? 'relative text-ink' : `relative rounded-xl bg-white text-ink shadow-2xl ring-1 ring-black/5 ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'}`}>
      {!bare && (
        <>
          <p className={`font-display font-bold leading-tight text-night ${compact ? 'text-[24px]' : 'text-[27px]'}`}>{heading}</p>
          <p className="mt-1 text-[15px] text-muted">No obligation. We call back within 1 business hour.</p>
        </>
      )}

      <div className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${bare ? '' : compact ? 'mt-4' : 'mt-5 sm:gap-3'}`}>
        <label htmlFor={id('first')} className="block">
          <span className="sr-only">First name (required)</span>
          <input id={id('first')} autoComplete="given-name" placeholder="First Name *" value={first} onInput={(e) => setFirst(e.currentTarget.value)}
            aria-invalid={!!errors.first} aria-describedby={err('first')} className={box(errors.first)} />
        </label>
        <label htmlFor={id('last')} className="block">
          <span className="sr-only">Last name</span>
          <input id={id('last')} autoComplete="family-name" placeholder="Last Name" value={last} onInput={(e) => setLast(e.currentTarget.value)} className={box()} />
        </label>
        <label htmlFor={id('phone')} className="block">
          <span className="sr-only">Phone (required)</span>
          <input id={id('phone')} type="tel" autoComplete="tel" placeholder="Phone *" value={phone} onInput={(e) => setPhone(formatPhone(e.currentTarget.value))}
            aria-invalid={!!errors.phone} aria-describedby={err('phone')} className={box(errors.phone)} />
        </label>
        <label htmlFor={id('email')} className="block">
          <span className="sr-only">Email</span>
          <input id={id('email')} type="email" autoComplete="email" placeholder="Email" value={email} onInput={(e) => setEmail(e.currentTarget.value)}
            aria-invalid={!!errors.email} aria-describedby={err('email')} className={box(errors.email)} />
        </label>
        <label htmlFor={id('location')} className="block">
          <span className="sr-only">Location (required)</span>
          <select id={id('location')} value={location} onChange={(e) => setLocation(e.currentTarget.value)}
            aria-invalid={!!errors.location} aria-describedby={err('location')} className={select(errors.location, !location)}>
            <option value="" disabled>Choose Location *</option>
            {locations.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
        <label htmlFor={id('service')} className="block">
          <span className="sr-only">Service (required)</span>
          <select id={id('service')} value={service} onChange={(e) => setService(e.currentTarget.value)}
            aria-invalid={!!errors.service} aria-describedby={err('service')} className={select(errors.service, !service)}>
            <option value="" disabled>Which Service? *</option>
            {serviceNames.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label htmlFor={id('message')} className="block sm:col-span-2">
          <span className="sr-only">Message</span>
          <textarea id={id('message')} rows={compact ? 2 : 3} placeholder="Leave a Message" value={message} onInput={(e) => setMessage(e.currentTarget.value)}
            className={`${box()} resize-y`} />
        </label>
      </div>

      {/* Honeypot: hidden from people and screen readers, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" value={hp} onInput={(e) => setHp(e.currentTarget.value)} /></label>
      </div>
      {errorList.length > 0 && (
        <div className="mt-3 space-y-1 text-[14.5px] font-medium text-alert" role="alert">
          {errorList.map((k) => <p key={k} id={id(`${k}-err`)}>{errors[k]}</p>)}
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className={`flex w-full items-center justify-center gap-2 rounded-md bg-copper-dark px-6 font-display font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#8A4216] disabled:opacity-70 ${compact ? 'mt-4 py-3.5 text-[19px]' : 'mt-5 py-4 text-[20px]'}`}>
        {status === 'sending' ? 'Sending…' : submitLabel}
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>
      <p className="mt-3 text-center text-[13.5px] text-muted">* Required. No spam, ever.</p>
    </form>
  );
}
