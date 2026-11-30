import { site, areas } from './site';

export type QA = { q: string; a: string };

export const faqSchema = (items: QA[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

// Homepage FAQ, grouped. Brand-named questions ("Is Desert Crown Roofing licensed...") are how people ask AI
// assistants about a company, so they double as GEO answers. Only confirmed facts go here.
export const homeFaqGroups: { id: string; label: string; items: QA[] }[] = [
  {
    id: 'company',
    label: 'About Desert Crown',
    items: [
      {
        q: 'What roofing services does Desert Crown Roofing offer?',
        a: 'Desert Crown Roofing replaces and repairs tile, metal, shingle and foam roofs in Arizona. That includes full roof replacement, tile underlayment replacement, roof repair, free estimates and roof certifications, monsoon and storm damage repair, and commercial and HOA roofing.',
      },
      {
        q: 'Is Desert Crown Roofing licensed and insured in Arizona?',
        a: `Yes. Desert Crown Roofing LLC is licensed, bonded and insured in Arizona under ${site.roc}, a CR-42 dual license that covers residential and commercial roofing. The license number is on every page of this site and on every quote.`,
      },
      {
        q: 'How do I verify Desert Crown Roofing’s Arizona contractor license?',
        a: `Search ${site.roc.replace('#', '')} or “Desert Crown Roofing” on the Arizona Registrar of Contractors website at azroc.gov. It shows the license status, classification and any complaints. We encourage every homeowner to check any roofer before hiring.`,
      },
      {
        q: 'How much experience does Desert Crown Roofing have?',
        a: `Desert Crown Roofing is a new company name with ${site.yearsExperience} years of hands-on roofing experience behind it, on tile, metal, shingle and foam roofs.`,
      },
      {
        q: 'What areas does Desert Crown Roofing serve?',
        a: `The Phoenix Valley, including ${areas.flatMap((a) => a.cities).slice(0, -1).join(', ')} and ${areas.flatMap((a) => a.cities).slice(-1)[0]}. If you are nearby and don’t see your city, call us.`,
      },
      {
        q: 'Does Desert Crown Roofing work on commercial roofs?',
        a: 'Yes. Our CR-42 license covers commercial roofing. We work on flat roof coatings, spray foam and repairs for businesses, property managers and HOA communities, and offer maintenance plans.',
      },
      {
        q: 'Do you work on older Arizona homes?',
        a: 'Yes. Homes from the 1950s to 1980s often have flat roof sections, older shingle roofs or tile over original underlayment. We inspect the decking and flashing carefully on older homes, where hidden damage is more common.',
      },
    ],
  },
  {
    id: 'cost',
    label: 'Cost & payment',
    items: [
      {
        q: 'Do you offer free roof estimates?',
        a: 'Yes. Every estimate is free and includes a photo report, so you see what we see. You get a written quote with no pressure to sign.',
      },
      {
        q: 'How much does a new roof cost in Arizona?',
        a: 'It depends on size, pitch and material. Published Phoenix cost guides put shingle at roughly $4.50 to $10.50 per square foot and tile at roughly $9 to $20 or more. Our roof cost calculator gives a quick range, and a free estimate gives you a written quote.',
      },
      {
        q: 'Do you offer financing?',
        a: site.financingLive
          ? 'Yes. Monthly payment options are available for qualified homeowners, so a needed roof does not have to wait.'
          : 'We are setting up monthly payment plans for qualified homeowners. Ask about the current options during your free estimate.',
      },
      {
        q: 'Will my homeowners insurance cover monsoon damage?',
        a: 'Many policies cover sudden storm damage such as wind-lifted tiles or hail, but not wear and tear from age. We document the damage with photos and measurements and can meet your adjuster on site.',
      },
    ],
  },
  {
    id: 'arizona',
    label: 'Arizona roofs',
    items: [
      {
        q: 'How long does a roof last in Arizona?',
        a: 'Concrete and clay tiles can last 50 years or more, but the underlayment beneath them usually lasts 15 to 20 years in Arizona heat. Asphalt shingles typically last 18 to 22 years here, shorter than in cooler states. Foam roofs need a new protective coating every 5 to 10 years.',
      },
      {
        q: 'My tile roof is leaking, but the tiles look fine. Why?',
        a: 'Tiles shed most of the water, but the underlayment underneath is what keeps your home dry. After years of desert heat, felt underlayment dries out, cracks and lets water through. The fix is usually an underlayment replacement: we lift your tiles, install new underlayment and flashing, then reset the same tiles.',
      },
      {
        q: 'What is the best roofing material for an Arizona home?',
        a: 'For pitched roofs, tile and metal last the longest in desert heat, often 40 years or more. Shingles cost less up front but usually last 18 to 22 years here. For flat roofs, spray foam with a reflective coating is the most common choice. HOA rules and budget usually decide between them.',
      },
      {
        q: 'How should I prepare my roof for monsoon season?',
        a: 'Before June 15, clear valleys, gutters and scuppers, look for slipped tiles or lifted shingles from the ground, trim branches over the roof, and recoat a worn foam roof. If your tile roof is 15 or more years old, have the underlayment inspected.',
      },
      {
        q: 'What should I do when my roof starts leaking?',
        a: 'Move belongings, catch the water, and take photos. Do not climb onto a wet roof. Call us so we can tarp or seal the area, then find the real source of the leak and give you a written repair price.',
      },
      {
        q: 'Do you handle HOA approval?',
        a: 'Yes. We prepare the material and color details most Arizona HOAs ask for, so your approval goes through without back-and-forth.',
      },
      {
        q: 'Can you work on a roof with solar panels?',
        a: 'Yes. For a re-roof, solar panels usually need to be removed and reinstalled by a solar company. We plan the schedule with them and seal every mount properly so the panels do not become a leak point.',
      },
    ],
  },
  {
    id: 'process',
    label: 'Process & warranty',
    items: [
      {
        q: 'How long does a roof replacement take?',
        a: 'Most homes take 2 to 5 working days, depending on roof size, material and weather. We protect your yard, clean up every day and walk the finished roof with you.',
      },
      {
        q: 'What warranty do you give on a new roof?',
        a: `Every roof comes with a ${site.warrantyYears}-year workmanship warranty from us, plus the manufacturer warranty on the materials, registered in your name and given to you in writing.`,
      },
      {
        q: 'How will I know what is happening during my project?',
        a: 'You get photos at the inspection, photos of the roof deck once the old roof is off and before anything new goes on, and a final walk-through before we call the job done.',
      },
      {
        q: 'How do I get started?',
        a: `Fill in the short form with your name, phone, city and the service you need, or call ${site.phone}. A roofer calls you back within one business hour to set up your free estimate.`,
      },
    ],
  },
];

export const homeFaq: QA[] = homeFaqGroups.flatMap((g) => g.items);

export const tileFaq: QA[] = [
  {
    q: 'Can you reuse my existing roof tiles?',
    a: 'In most cases, yes. Concrete tiles are durable, so we lift, stack and reset them. We replace any cracked or broken tiles with matching ones and tell you before the job if matches are hard to find.',
  },
  {
    q: 'How long does tile underlayment replacement take?',
    a: 'A typical Arizona home takes 3 to 5 working days. We only open as much roof as we can close the same day, so your home is never left exposed overnight.',
  },
  {
    q: 'Which underlayment do you recommend?',
    a: 'For most Arizona tile roofs we recommend a high-temperature synthetic underlayment or a double layer of 30-pound felt. Synthetic costs a little more but handles heat better and lasts longer. Your quote shows both options side by side.',
  },
  {
    q: 'Do I need a permit?',
    a: 'Most Arizona cities require a permit for re-roofing work, including tile lift-and-relay. We pull the permit and schedule the inspections for you.',
  },
  {
    q: 'What are the signs my underlayment is failing?',
    a: 'Water stains on ceilings, leaks during monsoon storms, damp insulation in the attic, and slipped or cracked tiles are the most common signs. A roof that is 15 or more years old is worth inspecting even without a visible leak.',
  },
];
