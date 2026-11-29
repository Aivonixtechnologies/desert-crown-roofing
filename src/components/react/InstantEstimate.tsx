import { useMemo, useState } from 'react';

type RoofType = { id: string; label: string; low: number; high: number; flat?: boolean };
type Props = { types: RoofType[]; minJob?: number; sample?: boolean; ctaHref?: string };

const money = (n: number) => '$' + (Math.round(n / 500) * 500).toLocaleString('en-US');

// Roof area is larger than floor area: pitch + overhangs on sloped roofs, a little edge detail on flat roofs.
const PITCH_FACTOR = 1.2;
const FLAT_FACTOR = 1.05;
const TWO_STORY_LABOR = 1.08;

export default function InstantEstimate({ types, minJob = 0, sample = true, ctaHref = '/free-inspection/' }: Props) {
  const [typeId, setTypeId] = useState(types[0].id);
  const [sqft, setSqft] = useState(2000);
  const [stories, setStories] = useState(1);
  const t = types.find((x) => x.id === typeId) ?? types[0];

  const { area, low, high } = useMemo(() => {
    const area = Math.round(((sqft / stories) * (t.flat ? FLAT_FACTOR : PITCH_FACTOR)) / 10) * 10;
    const f = stories > 1 ? TWO_STORY_LABOR : 1;
    return { area, low: Math.max(area * t.low * f, minJob), high: Math.max(area * t.high * f, minJob) };
  }, [sqft, stories, t, minJob]);

  const chip = (on: boolean) =>
    `rounded-md border px-3 py-2.5 text-[15.5px] font-medium transition-colors ${on ? 'border-copper bg-copper-dark text-white' : 'border-white/20 bg-white/5 text-white/85 hover:border-white/50'}`;

  return (
    <div className="grid overflow-hidden rounded-2xl shadow-xl ring-1 ring-line lg:grid-cols-2">
      <div className="bg-night p-7 text-white sm:p-9">
        <p className="eyebrow !text-copper-light">Your home</p>
        <fieldset className="mt-4">
          <legend className="text-[15px] font-semibold">Roof type</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {types.map((x) => (
              <label key={x.id} className={`cursor-pointer ${chip(x.id === typeId)}`}>
                <input type="radio" name="est-type" value={x.id} checked={x.id === typeId} onChange={() => setTypeId(x.id)} className="sr-only" />
                {x.label}
              </label>
            ))}
          </div>
        </fieldset>
        <label htmlFor="est-sqft" className="mt-6 block text-[15px] font-semibold">
          Home size: <span className="font-display text-[20px] text-copper-light tabular-nums">{sqft.toLocaleString('en-US')} sq ft</span>
        </label>
        <input id="est-sqft" type="range" min={800} max={6000} step={100} value={sqft} onInput={(e) => setSqft(+e.currentTarget.value)} className="mt-3 w-full accent-[#C9692C]" />
        <fieldset className="mt-6">
          <legend className="text-[15px] font-semibold">Stories</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[1, 2].map((n) => (
              <label key={n} className={`cursor-pointer text-center ${chip(n === stories)}`}>
                <input type="radio" name="est-stories" value={n} checked={n === stories} onChange={() => setStories(n)} className="sr-only" />
                {n === 1 ? 'One story' : 'Two stories'}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="flex flex-col bg-white p-7 sm:p-9" aria-live="polite">
        <p className="text-[15px] font-semibold uppercase tracking-[0.1em] text-muted">Estimated price range</p>
        <p className="mt-2 font-display text-[42px] font-bold leading-none text-night tabular-nums sm:text-[52px]">
          {money(low)} <span className="text-muted">–</span> {money(high)}
        </p>
        <p className="mt-3 text-[16px] text-muted">
          {t.label} · about {area.toLocaleString('en-US')} sq ft of roof · {stories === 1 ? 'one story' : 'two stories'}
        </p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[15.5px] text-ink marker:text-copper-dark">
          <li>Includes tear-off, underlayment, flashing, installation and clean-up.</li>
          <li>Damaged decking, if found, is priced per sheet in your written quote.</li>
        </ul>
        <a href={ctaHref} className="btn-primary mt-7 self-start">Get my exact price</a>
        <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
          {sample ? 'Ballpark only, based on published Phoenix-area cost ranges for 2025–26. ' : 'Ballpark only, based on our typical Arizona pricing. '}
          Roof size, pitch, access and repairs change the price. Your free inspection and written quote give the real number.
        </p>
      </div>
    </div>
  );
}
