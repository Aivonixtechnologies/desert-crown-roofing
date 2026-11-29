import { useState } from 'react';

// Interactive cross-section of an Arizona tile roof. Pick a layer to see what it does and how it fails.
const layers = [
  {
    id: 'tile',
    name: 'Concrete or clay tile',
    life: '40–50+ years',
    does: 'Blocks sun and sheds most of the rain. Tiles are tough, but they are not waterproof. Some water always gets under them.',
    fails: 'Cracked or slipped tiles from foot traffic, wind or hail.',
  },
  {
    id: 'batten',
    name: 'Battens',
    life: '20–30 years',
    does: 'Wood strips that hold the tiles in place and lift them so water can drain underneath.',
    fails: 'Rot where water has been sitting, which loosens tiles.',
  },
  {
    id: 'underlayment',
    name: 'Underlayment',
    life: '15–20 years (felt)',
    does: 'The real waterproof layer. It carries the water that gets past the tiles down to the gutter.',
    fails: 'Arizona heat dries felt out until it cracks. This is where most tile roof leaks start, even when the tiles look perfect.',
  },
  {
    id: 'deck',
    name: 'Roof deck',
    life: 'Life of the home, if kept dry',
    does: 'The plywood or boards everything is fastened to.',
    fails: 'Soft, stained or rotted wood once the underlayment above it has failed.',
  },
] as const;

type Id = (typeof layers)[number]['id'];

export default function RoofLayers() {
  const [sel, setSel] = useState<Id>('underlayment');
  const cur = layers.find((l) => l.id === sel)!;
  const dim = (id: Id) => (sel === id ? 1 : 0.28);
  const tiles = Array.from({ length: 9 }, (_, i) => i);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <div className="rounded-2xl bg-sand p-4 sm:p-8">
        <svg viewBox="0 0 640 330" role="img" aria-label={`Cross-section of a tile roof. Highlighted layer: ${cur.name}`} className="h-auto w-full">
          <g transform="rotate(-9 320 165)">
            {/* deck */}
            <g opacity={dim('deck')} style={{ transition: 'opacity .25s' }}>
              <rect x="20" y="215" width="610" height="34" rx="2" fill="#C99B67" />
              {Array.from({ length: 12 }, (_, i) => <line key={i} x1={30 + i * 52} y1="218" x2={70 + i * 52} y2="246" stroke="#A97C4C" strokeWidth="2" />)}
            </g>
            {/* underlayment */}
            <g opacity={dim('underlayment')} style={{ transition: 'opacity .25s' }}>
              <rect x="20" y="203" width="610" height="12" fill="#2A2F3A" />
              {sel === 'underlayment' && (
                <>
                  <path d="M150 203 l6 6 l-4 3 l7 3" stroke="#F0B27F" strokeWidth="2.5" fill="none" />
                  <path d="M380 203 l-5 5 l5 4 l-6 3" stroke="#F0B27F" strokeWidth="2.5" fill="none" />
                </>
              )}
            </g>
            {/* battens */}
            <g opacity={dim('batten')} style={{ transition: 'opacity .25s' }}>
              {Array.from({ length: 6 }, (_, i) => <rect key={i} x={45 + i * 105} y="185" width="30" height="18" rx="2" fill="#8A6A45" />)}
            </g>
            {/* tiles */}
            <g opacity={dim('tile')} style={{ transition: 'opacity .25s' }}>
              {tiles.map((i) => (
                // S-tile profile: a raised cap and a pan that sits on the battens, with real thickness.
                <path key={i} d={`M${20 + i * 68} 176 q17 -40 34 0 q17 26 34 0 v-11 q-17 26 -34 0 q-17 -40 -34 0 z`} fill={i % 2 ? '#B5643A' : '#C26F44'} stroke="#8E4A26" strokeWidth="1.5" strokeLinejoin="round" />
              ))}
            </g>
            {/* water drops */}
            <g fill="#5B8FC9">
              <path d="M120 120 q6 10 0 16 q-6 -6 0 -16z" />
              <path d="M300 95 q6 10 0 16 q-6 -6 0 -16z" />
              <path d="M470 110 q6 10 0 16 q-6 -6 0 -16z" />
            </g>
          </g>
        </svg>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Roof layers">
          {layers.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={sel === l.id}
              onClick={() => setSel(l.id)}
              className={`rounded-full px-4 py-2 font-display text-[16px] font-semibold transition-colors ${sel === l.id ? 'bg-night text-white' : 'bg-white text-night ring-1 ring-line hover:ring-night/40'}`}
            >
              {l.name}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" aria-live="polite">
        <p className="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-copper-dark">Typical life in Arizona: {cur.life}</p>
        <h3 className="mt-2 text-[34px] font-bold leading-tight">{cur.name}</h3>
        <p className="mt-4 text-[18px] leading-relaxed text-ink">{cur.does}</p>
        <p className="mt-4 rounded-lg border-l-4 border-copper bg-white p-4 text-[17px] leading-relaxed text-ink ring-1 ring-line">
          <strong className="text-night">How it fails: </strong>{cur.fails}
        </p>
      </div>
    </div>
  );
}
