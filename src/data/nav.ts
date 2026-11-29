// Main navigation (mega-menu). Every real page is reachable from here, so the site reads as a full website.
import { cityPages } from './site';

export type NavLink = { href: string; label: string; note?: string };
export type NavItem = { label: string; href: string; children?: NavLink[]; wide?: boolean };

export const nav: NavItem[] = [
  {
    label: 'Residential',
    href: '/roof-replacement/',
    wide: true,
    children: [
      { href: '/roof-replacement/', label: 'Roof Replacement', note: 'Tile, metal, shingle and foam' },
      { href: '/tile-roof-underlayment-replacement/', label: 'Tile Underlayment Replacement', note: 'The fix for most tile leaks' },
      { href: '/metal-roof-replacement/', label: 'Metal Roofing', note: 'Standing seam and stone-coated steel' },
      { href: '/shingle-roofing/', label: 'Shingle Roofing', note: 'Heat- and wind-rated shingles' },
      { href: '/foam-flat-roofing/', label: 'Foam & Flat Roofs', note: 'Spray foam, recoats, ponding' },
      { href: '/roof-repair/', label: 'Roof Repair', note: 'Leaks found and fixed' },
      { href: '/roof-inspection/', label: 'Inspections & Certifications', note: 'Free photo report' },
      { href: '/monsoon-storm-damage/', label: 'Monsoon & Storm Damage', note: 'Tarping and insurance help' },
    ],
  },
  { label: 'Commercial', href: '/commercial-roofing/' },
  {
    label: 'Service Areas',
    href: '/service-areas/',
    children: [
      ...cityPages.filter((c) => c.built).map((c) => ({ href: `/areas/${c.slug}/`, label: `${c.city}, AZ` })),
      { href: '/service-areas/', label: 'All service areas →' },
    ],
  },
  {
    label: 'Resources',
    href: '/blog/',
    children: [
      { href: '/blog/', label: 'Roofing Guides', note: 'Costs, monsoon prep, insurance' },
      { href: '/roof-cost-calculator/', label: 'Roof Cost Calculator', note: 'A price range in seconds' },
      { href: '/faq/', label: 'FAQ', note: 'Arizona roofing questions' },
      { href: '/warranty/', label: 'Warranty', note: '10-year workmanship' },
      { href: '/financing/', label: 'Financing', note: 'Ways to pay for a roof' },
    ],
  },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/free-inspection/' },
];
