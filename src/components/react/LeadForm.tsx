import { useState, type FormEvent } from 'react';
import { site } from '../../data/site';

type Props = { idPrefix: string; heading?: string; dark?: boolean; compact?: boolean; defaultRoof?: string };

const roofTypes = ['Tile', 'Metal', 'Shingle', 'Foam / flat', 'Not sure'];

function formatPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const live = !!site.emailjs.serviceId;

// Arizona ZIP codes run 85001–86556.
const isArizonaZip = (z: string) => /^\d{5}$/.test(z) && +z >= 85001 && +z <= 86556;

function track(event: string, data: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push({ event, ...data });
}

export default function LeadForm({ idPrefix, heading = 'Book your free roof inspection', compact = false, defaultRoof = 'Tile' }: Props) {
  const [roof, setRoof] = useState(roofTypes.includes(defaultRoof) ? defaultRoof : 'Tile');
  const [zip, setZip] = useState('');
  const [phone, setPhone] = useState('');
  const [hp, setHp] = useState(''); // honeypot
  const [errors, setErrors] = useState<{ zip?: string; phone?: string; send?: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^\d{5}$/.test(zip)) next.zip = 'Enter your 5-digit ZIP code.';
    else if (!isArizonaZip(zip)) next.zip = 'That ZIP is outside Arizona. We only serve Arizona homes.';
    if (phone.replace(/\D/g, '').length !== 10) next.phone = 'Enter a 10-digit phone number.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const page = window.location.pathname;
    // Bots fill the hidden field: show success but send nothing, so they don't use up the email quota.
    if (!live || hp) {
      setStatus('sent');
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
            phone,
            roof,
            zip,
            page: window.location.origin + page,
            referrer: document.referrer || 'Direct visit',
            utm: utm || 'None',
            submitted_at: new Date().toLocaleString('en-US', { timeZone: 'America/Phoenix', dateStyle: 'medium', timeStyle: 'short' }),
          },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track('generate_lead', { form: idPrefix, roof_type: roof, page });
      setStatus('sent');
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
          Thanks. A roofing specialist will call {phone} within one business hour to set up your free inspection.
        </p>
        {!live && (
          <p className="mt-4 rounded-md bg-sand px-3 py-2 text-[13.5px] text-muted">
            Preview note: on the live site this request is emailed to the office instantly.
          </p>
        )}
        <button type="button" onClick={() => setStatus('idle')} className="mt-5 font-display text-[17px] font-semibold text-copper-dark underline underline-offset-4">
          Send another request
        </button>
      </div>
    );
  }

  const field = `mt-1.5 block w-full rounded-md border border-line bg-white px-3.5 ${compact ? 'py-2.5' : 'py-3'} text-[17px] text-ink placeholder:text-[#8A8F9A] focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/30`;

  return (
    <form onSubmit={submit} noValidate className={`relative rounded-xl bg-white text-ink shadow-2xl ring-1 ring-black/5 ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'}`}>
      <p className={`font-display font-bold leading-tight text-night ${compact ? 'text-[24px]' : 'text-[27px]'}`}>{heading}</p>
      <p className="mt-1 text-[15px] text-muted">Takes 20 seconds. No obligation.</p>

      <fieldset className={compact ? 'mt-4' : 'mt-5'}>
        <legend className="text-[15px] font-semibold text-night">Roof type</legend>
        <div className={compact ? 'mt-2 flex flex-wrap gap-1.5' : 'mt-2 grid grid-cols-2 gap-2'}>
          {roofTypes.map((t) => (
            <label key={t} className={`${compact ? 'rounded-full px-3.5 py-1.5 text-[14.5px]' : `${t === 'Not sure' ? 'col-span-2 ' : ''}rounded-md px-2 py-2.5 text-[15.5px]`} flex cursor-pointer items-center justify-center border font-medium transition-colors ${roof === t ? 'border-night bg-night text-white' : 'border-line bg-white text-ink hover:border-night/40'}`}>
              <input type="radio" name={`${idPrefix}-roof`} value={t} checked={roof === t} onChange={() => setRoof(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`grid gap-3 sm:grid-cols-[0.8fr_1.2fr] ${compact ? 'mt-3' : 'mt-4 sm:gap-4'}`}>
        <label htmlFor={`${idPrefix}-zip`} className="block text-[15px] font-semibold text-night">
          ZIP code
          <input id={`${idPrefix}-zip`} inputMode="numeric" autoComplete="postal-code" placeholder="85001" maxLength={5} value={zip}
            onInput={(e) => setZip(e.currentTarget.value.replace(/\D/g, ''))} aria-invalid={!!errors.zip} aria-describedby={`${idPrefix}-zip-err`} className={field} />
        </label>
        <label htmlFor={`${idPrefix}-phone`} className="block text-[15px] font-semibold text-night">
          Mobile phone
          <input id={`${idPrefix}-phone`} type="tel" autoComplete="tel" placeholder="(602) 000-0000" value={phone}
            onInput={(e) => setPhone(formatPhone(e.currentTarget.value))} aria-invalid={!!errors.phone} aria-describedby={`${idPrefix}-phone-err`} className={field} />
        </label>
      </div>
      {/* Honeypot: hidden from people and screen readers, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" value={hp} onInput={(e) => setHp(e.currentTarget.value)} /></label>
      </div>
      {(errors.zip || errors.phone || errors.send) && (
        <div className="mt-3 space-y-1 text-[14.5px] font-medium text-alert" role="alert">
          {errors.zip && <p id={`${idPrefix}-zip-err`}>{errors.zip}</p>}
          {errors.phone && <p id={`${idPrefix}-phone-err`}>{errors.phone}</p>}
          {errors.send && <p>{errors.send}</p>}
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className={`flex w-full items-center justify-center gap-2 rounded-md bg-copper-dark px-6 font-display font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#8A4216] disabled:opacity-70 ${compact ? 'mt-4 py-3.5 text-[19px]' : 'mt-5 py-4 text-[20px]'}`}>
        {status === 'sending' ? 'Sending…' : 'Book My Free Inspection'}
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>
      <p className="mt-3 text-center text-[13.5px] text-muted">We call back within 1 business hour. No spam, ever.</p>
    </form>
  );
}
