// Business facts used across the whole site (header, footer, schema, llms.txt).
export const site = {
  name: 'Desert Crown Roofing',
  legalName: 'Desert Crown Roofing LLC',
  url: 'https://desertcrownroofing.com',
  state: 'Arizona',
  phone: '(602) 654-2541',
  phoneHref: 'tel:+16026542541',
  email: 'desertcrownroofing@gmail.com',
  roc: 'ROC #369258', // CR-42 dual roofing license
  yearsExperience: 23,
  warrantyYears: 10, // workmanship warranty, plus the manufacturer's warranty
  financingLive: false, // true once a financing partner is live
  social: [] as { name: string; href: string }[], // none yet
  hours: 'Mon–Sat, 7 am – 6 pm',
  isMockup: true, // true = noindex on every page
  // EmailJS lead delivery. These IDs are public by design. An empty serviceId puts the form in preview mode.
  emailjs: { serviceId: 'service_d7vxbel', templateId: 'template_dgtil1e', publicKey: 'OTSq5xOIu6K8X7gtJ' },
  googleTagId: 'GTM-T47KN2SL' as string, // Google tag (GA4); analytics loads only when set
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: 'tile' | 'metal' | 'shingle' | 'foam' | 'repair' | 'inspect' | 'storm' | 'replace' | 'commercial';
  built?: boolean; // page exists
};

export const services: Service[] = [
  { slug: 'roof-replacement', title: 'Roof Replacement', short: 'Full tear-off and new tile, metal, shingle and foam roofs.', icon: 'replace', built: true },
  { slug: 'tile-roof-underlayment-replacement', title: 'Tile Underlayment Replacement', short: 'Lift and reset your tiles over new underlayment. The fix for most Arizona tile leaks.', icon: 'tile', built: true },
  { slug: 'metal-roof-replacement', title: 'Metal Roof Replacement', short: 'Standing seam and stone-coated steel roofs that reflect desert sun and last for decades.', icon: 'metal', built: true },
  { slug: 'shingle-roofing', title: 'Shingle Roofing', short: 'Architectural shingles rated for desert heat and monsoon winds.', icon: 'shingle', built: true },
  { slug: 'foam-flat-roofing', title: 'Foam & Flat Roofs', short: 'Spray foam, coatings and recoats for flat and low-slope roofs.', icon: 'foam', built: true },
  { slug: 'roof-repair', title: 'Roof Repair', short: 'Leaks, cracked tiles, flashing and valleys, found and fixed.', icon: 'repair', built: true },
  { slug: 'roof-inspection', title: 'Inspections & Roof Certifications', short: 'Photo reports for homeowners, buyers, sellers and insurers.', icon: 'inspect', built: true },
  { slug: 'monsoon-storm-damage', title: 'Monsoon & Storm Damage', short: 'Emergency tarping, documentation and insurance claim support.', icon: 'storm', built: true },
  { slug: 'commercial-roofing', title: 'Commercial Roofing', short: 'Flat roofs, coatings and maintenance plans for businesses and HOAs.', icon: 'commercial', built: true },
];

export const areas: { region: string; cities: string[] }[] = [
  { region: 'Central & North Valley', cities: ['Phoenix', 'Scottsdale', 'Paradise Valley', 'Cave Creek', 'Fountain Hills'] },
  { region: 'East Valley', cities: ['Mesa', 'Gilbert', 'Chandler', 'Tempe', 'Queen Creek', 'San Tan Valley'] },
  { region: 'West Valley', cities: ['Glendale', 'Peoria', 'Surprise', 'Goodyear', 'Avondale', 'Buckeye'] },
];

// Instant Estimate tool: installed price per sq ft of ROOF area.
// Ballpark ranges from public Phoenix-area cost guides (2025-26). sample:true shows that note under the calculator.
export const estimate = {
  sample: true,
  minJob: 0, // minimum job in $ (0 = not shown)
  types: [
    { id: 'underlayment', label: 'Tile underlayment (reuse tiles)', low: 4, high: 8 },
    { id: 'tile', label: 'New tile roof', low: 9, high: 20 },
    { id: 'metal', label: 'Metal roof', low: 10, high: 18 },
    { id: 'shingle', label: 'Shingle roof', low: 4.5, high: 10.5 },
    { id: 'foam', label: 'Foam / flat roof', low: 4, high: 9, flat: true },
  ],
};

// City pages (PDF plan: 10 at launch, URL /areas/{slug}/). Set built: true when the page exists.
export const cityPages: { city: string; slug: string; built?: boolean }[] = [
  'Phoenix', 'Scottsdale', 'Mesa', 'Gilbert', 'Chandler', 'Tempe', 'Glendale', 'Peoria', 'Surprise', 'Queen Creek',
].map((city) => ({ city, slug: `${city.toLowerCase().replace(/\s+/g, '-')}-az`, built: true }));
export const cityHref = (city: string) => {
  const c = cityPages.find((p) => p.city === city);
  return c?.built ? `/areas/${c.slug}/` : undefined;
};

export const photoCredits =
  'Roofing job photos: our crew. Arizona photos via Wikimedia Commons: Hunter Trick (CC BY-SA 4.0), Chris J (CC BY-SA 2.0), Ken Bosma (CC BY 2.0), Alan Stark (CC BY-SA 2.0), Quintin Soloviev (CC BY 4.0), Beyond My Ken (CC BY-SA 4.0), Tony the Marine (CC BY-SA 3.0), RandomMainstream (CC0), Ixnayonthetimmay (CC BY 3.0), Eustress (public domain), Mwinog2777 (CC BY-SA 4.0), Sean1sposato (CC BY-SA 4.0), W.carter (CC0), and NIOSH (public domain).';
