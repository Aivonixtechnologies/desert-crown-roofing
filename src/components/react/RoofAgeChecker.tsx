import { useState } from 'react';

type RoofType = 'tile' | 'shingle' | 'foam';

// General Arizona guidance. Thresholds are in years since the roof was installed or last replaced.
const RULES: Record<RoofType, { label: string; plan: number; act: number; scale: number; good: string; plan_msg: string; act_msg: string }> = {
  tile: {
    label: 'Tile',
    plan: 12,
    act: 18,
    scale: 30,
    good: 'Your tiles can last 50 years, and your underlayment is still young. A quick check after each monsoon season is enough.',
    plan_msg: 'Tiles last decades, but the felt underlayment under them usually wears out after 15 to 20 Arizona summers. Start planning and get a baseline inspection.',
    act_msg: 'Your underlayment is at or past its typical Arizona lifespan. This is when most tile roofs start leaking, even if the tiles look perfect. Book an inspection.',
  },
  shingle: {
    label: 'Shingle',
    plan: 12,
    act: 18,
    scale: 30,
    good: 'Your shingles are in their prime. Keep an eye out for granule loss after heavy storms.',
    plan_msg: 'Desert sun shortens shingle life. Many "25-year" shingles in Arizona need replacing around 18 to 22 years. Time to plan.',
    act_msg: 'Your shingles are near the end of their usual Arizona lifespan. Curling, cracking or bare spots mean it is time for a replacement quote.',
  },
  foam: {
    label: 'Foam / flat',
    plan: 5,
    act: 9,
    scale: 15,
    good: 'Your foam roof coating is recent. Keep drains clear and check for blisters each spring.',
    plan_msg: 'Foam roofs need a fresh protective coating every 5 to 10 years. Plan a recoat before the foam itself is exposed to UV.',
    act_msg: 'Your coating is likely worn. A recoat now costs far less than replacing foam damaged by sun and water.',
  },
};

const THIS_YEAR = 2026;

export default function RoofAgeChecker({ initialType = 'tile' as RoofType, initialYear = 2006 }) {
  const [type, setType] = useState<RoofType>(initialType);
  const [year, setYear] = useState(initialYear);
  const r = RULES[type];
  const age = Math.max(0, THIS_YEAR - year);
  const status = age >= r.act ? 'act' : age >= r.plan ? 'plan' : 'good';
  const pill = {
    good: { text: 'Looking good', cls: 'bg-success/12 text-success ring-success/30' },
    plan: { text: 'Plan ahead', cls: 'bg-warn/12 text-[#8A5A12] ring-warn/40' },
    act: { text: 'Inspect now', cls: 'bg-alert/10 text-alert ring-alert/35' },
  }[status];
  const msg = status === 'act' ? r.act_msg : status === 'plan' ? r.plan_msg : r.good;
  const pct = (v: number) => `${Math.min(100, (v / r.scale) * 100)}%`;
  const years = Array.from({ length: THIS_YEAR - 1969 }, (_, i) => THIS_YEAR - i);

  return (
    <div className="grid overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="bg-night p-7 text-white sm:p-9">
        <p className="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-copper-light">Your roof</p>
        <fieldset className="mt-5">
          <legend className="text-[15px] font-semibold">Roof type</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(Object.keys(RULES) as RoofType[]).map((t) => (
              <label key={t} className={`flex cursor-pointer items-center justify-center rounded-md border px-2 py-2.5 text-center text-[15.5px] font-medium transition-colors ${type === t ? 'border-copper bg-copper-dark text-white' : 'border-white/25 text-white/85 hover:border-white/60'}`}>
                <input type="radio" name="roof-age-type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                {RULES[t].label}
              </label>
            ))}
          </div>
        </fieldset>
        <label htmlFor="roof-age-year" className="mt-6 block text-[15px] font-semibold">
          Year the roof was installed or last replaced
          <select id="roof-age-year" value={year} onChange={(e) => setYear(+e.target.value)}
            className="mt-2 block w-full rounded-md border border-white/25 bg-night-soft px-3.5 py-3 text-[17px] text-white focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/40">
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <p className="mt-4 text-[14px] text-white/65">Not sure? Use the year your home was built.</p>
      </div>

      <div className="p-7 sm:p-9" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-display text-[56px] font-bold leading-none text-night tabular-nums">
            {age}<span className="ml-2 text-[22px] font-semibold text-muted">years old</span>
          </p>
          <span className={`rounded-full px-3.5 py-1.5 font-display text-[16px] font-semibold tracking-[0.04em] ring-1 ${pill.cls}`}>{pill.text}</span>
        </div>

        <div className="mt-6" aria-hidden="true">
          <div className="relative h-3 overflow-hidden rounded-full bg-sand-deep">
            <div className="absolute inset-y-0 left-0 bg-success/70" style={{ width: pct(r.plan) }} />
            <div className="absolute inset-y-0 bg-warn/70" style={{ left: pct(r.plan), width: `calc(${pct(r.act)} - ${pct(r.plan)})` }} />
            <div className="absolute inset-y-0 right-0 bg-alert/70" style={{ left: pct(r.act) }} />
          </div>
          <div className="relative h-5">
            <span className="absolute top-0 h-5 w-1 -translate-x-1/2 rounded bg-night" style={{ left: pct(age) }} />
          </div>
          <div className="flex justify-between text-[13px] text-muted tabular-nums">
            <span>0 yrs</span><span>{r.plan} yrs</span><span>{r.act} yrs</span><span>{r.scale}+ yrs</span>
          </div>
        </div>

        <p className="mt-5 text-[16.5px] leading-relaxed text-ink">{msg}</p>
        <a href="#inspection" className="mt-6 inline-flex items-center gap-2 font-display text-[19px] font-semibold text-copper-dark hover:text-[#9C4D1C]">
          Get a free inspection with photos
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        <p className="mt-4 text-[13px] text-muted">General guidance for Arizona roofs. An inspection is the only way to know your roof's real condition.</p>
      </div>
    </div>
  );
}
