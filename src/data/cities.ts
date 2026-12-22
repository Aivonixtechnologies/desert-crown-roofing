// City page content (PDF plan p.6: every city page is written from scratch — local roof types,
// HOA and permit notes, local FAQ). Facts are kept general where details vary by street or year;
// never claim jobs or reviews in a city until real ones exist.
import type { QA } from './faq';

export type City = {
  city: string;
  slug: string;
  img: string; // key in the photo map of src/pages/areas/[slug].astro
  metaDescription: string;
  intro: string;
  quick: QA;
  facts: { k: string; v: string }[];
  roofs: { heading: string; paragraphs: string[] };
  neighborhoods: { name: string; note: string }[];
  local: string[]; // HOA + permit notes
  sources?: { label: string; href: string }[]; // official pages behind the local notes
  repairFirst?: boolean; // title and H1 lead with "Roof Repair"
  repair?: { heading: string; intro: string; rows: { roof: string; href: string; signs: string; fix: string; replace: string }[] };
  top: string[]; // service slugs to feature
  faq: QA[];
  nearby: string[];
};

export const cities: City[] = [
  {
    city: 'Phoenix',
    slug: 'phoenix-az',
    img: 'ahwatukee',
    metaDescription: 'Roof replacement and repair in Phoenix, AZ: tile underlayment, flat and foam roofs, shingle and metal. Licensed, 10-year warranty, free estimate with photos.',
    intro: 'From mid-century ranch homes in Arcadia and central Phoenix to tile-roofed subdivisions in Ahwatukee and North Phoenix, we repair and replace every roof type Phoenix homes are built with.',
    quick: {
      q: 'What roof types are most common in Phoenix?',
      a: 'Concrete tile is the most common roof on Phoenix homes built since the 1980s, usually over felt underlayment that lasts about 15 to 20 years in the heat. Older central Phoenix neighborhoods have more shingle roofs and flat foam or built-up roofs. With intense monsoon storms each summer, the condition of the underlayment and flashing matters as much as the roof surface.',
    },
    facts: [
      { k: 'Common roof', v: 'Tile' },
      { k: 'Older homes', v: 'Flat, shingle' },
      { k: 'Permits', v: 'City' },
    ],
    roofs: {
      heading: 'Phoenix roofs span 70 years of building',
      paragraphs: [
        'Phoenix is a city of many eras. Homes from the 1950s and 60s often have shingle roofs or flat roof sections behind parapets. Neighborhoods built from the 1980s on are mostly concrete tile.',
        'Each era fails differently. Flat roofs pond and crack at the parapets, old shingles curl and lose granules, and tile roofs leak when the felt underlayment beneath them dries out, even when the tiles still look fine.',
      ],
    },
    neighborhoods: [
      { name: 'Arcadia', note: 'Large 1950s–60s ranch homes, often with shingle, low-slope or flat sections, and many upgraded to tile over the years.' },
      { name: 'Historic districts', note: 'Willo, Encanto-Palmcroft, Coronado and others. Changes to roof material or look may need historic preservation review.' },
      { name: 'Ahwatukee', note: 'Homes from the 1970s to 1990s, many with tile underlayment now well past its Arizona lifespan.' },
      { name: 'North Phoenix', note: 'Desert Ridge and nearby master-planned areas: 1990s–2000s tile roofs with HOA rules on tile color and profile.' },
    ],
    local: [
      'Building permits in Phoenix are issued by the City of Phoenix Planning & Development Department. We confirm whether your roof job needs one and pull it for you.',
      'If your home is in a designated historic district, changes to roof material, color or shape may need review by the City’s Historic Preservation Office. Like-for-like replacement is usually simpler.',
      'Master-planned communities usually require HOA approval of tile color and profile before a re-roof. We prepare the submittal.',
    ],
    top: ['tile-roof-underlayment-replacement', 'foam-flat-roofing', 'roof-replacement'],
    faq: [
      { q: 'Do I need a permit to replace my roof in Phoenix?', a: 'Many re-roofing jobs in Phoenix need a permit from the City of Phoenix Planning & Development Department, depending on the scope of work. We check what your job requires and handle the permit and inspections.' },
      { q: 'My Phoenix home has a flat roof. What are my options?', a: 'If the roof is dry and sound, a silicone or acrylic recoat can add years of life. If it ponds or has wet areas, we repair those and can rebuild the slope with spray foam, then coat it. A full replacement is needed only when damage is widespread.' },
      { q: 'Can I change my roof material in a Phoenix historic district?', a: 'Possibly, but changes to roof material, color or shape in a designated historic district may need review by the City of Phoenix Historic Preservation Office. We help you find out what applies before work starts.' },
      { q: 'How soon can you inspect my roof in Phoenix?', a: 'We call back within one business hour of your request to set a time. If your roof is leaking now, call us so we can help secure it.' },
    ],
    nearby: ['Scottsdale', 'Glendale', 'Tempe'],
  },
  {
    city: 'Scottsdale',
    slug: 'scottsdale-az',
    img: 'scottsdale',
    metaDescription: 'Scottsdale roofing: foam and flat roofs on Santa Fe homes, tile and clay roofs in North Scottsdale, HOA approvals handled. Free estimate with photos.',
    intro: 'Santa Fe flat roofs in central and south Scottsdale, tile and clay roofs in the master-planned communities to the north, and the HOA approvals that come with them.',
    quick: {
      q: 'What roofs need the most care in Scottsdale?',
      a: 'Scottsdale has two main roof types. Flat roofs behind parapet walls on Santa Fe and Pueblo-style homes need their foam coating renewed every 5 to 10 years. Concrete and clay tile roofs in communities like McCormick Ranch, Grayhawk and DC Ranch need their underlayment replaced after about 15 to 20 years. Both need parapet and flashing checks before monsoon season.',
    },
    facts: [
      { k: 'Common roof', v: 'Tile, foam' },
      { k: 'HOAs', v: 'Most areas' },
      { k: 'Permits', v: 'City' },
    ],
    roofs: {
      heading: 'Flat roofs, tile roofs and strict design rules',
      paragraphs: [
        'Scottsdale’s Santa Fe and Pueblo-style homes hide flat or low-slope roofs behind stucco parapets. Water drains through scuppers, so when the foam coating wears thin or the slope settles, water ponds and works its way in at the walls.',
        'North of Shea, most homes have concrete or clay tile in colors and profiles set by HOA design guidelines. Clay tile is beautiful and long-lived, but brittle underfoot, so it takes careful hands to lift and reset.',
      ],
    },
    neighborhoods: [
      { name: 'South Scottsdale', note: '1950s–70s ranch homes with shingle and flat roofs, many due for a full replacement.' },
      { name: 'McCormick Ranch & Gainey Ranch', note: '1970s–80s HOA communities with a mix of tile and flat roofs, now on their second or third roof.' },
      { name: 'Grayhawk & DC Ranch', note: '1990s–2000s tile roofs with active design review for any change in color or profile.' },
      { name: 'Santa Fe custom homes', note: 'Flat foam roofs with parapets, scuppers and canales that need regular recoats.' },
    ],
    local: [
      'Permits for re-roofing in Scottsdale are handled through the City of Scottsdale. We confirm what your job needs and take care of it.',
      'Most Scottsdale master-planned communities have design review committees that approve tile color, profile and sometimes roof material before work begins.',
      'Reusing your existing tiles during an underlayment replacement keeps the look unchanged, which usually makes HOA approval simple.',
    ],
    top: ['foam-flat-roofing', 'tile-roof-underlayment-replacement', 'roof-replacement'],
    faq: [
      { q: 'Does my Scottsdale HOA need to approve a new roof?', a: 'In most master-planned communities, yes, if the color, tile profile or material changes. We gather the product details and samples your HOA asks for and submit them with you.' },
      { q: 'How often should a Scottsdale foam roof be recoated?', a: 'Every 5 to 10 years, depending on the coating and sun exposure. Check it after each monsoon season for blisters, cracks or exposed foam.' },
      { q: 'Can I switch from tile to metal in Scottsdale?', a: 'In some communities. Standing seam and stone-coated steel are allowed by some HOA guidelines and not others, so we check your community’s rules before quoting.' },
      { q: 'Do you work on clay tile roofs?', a: 'Yes. Clay tile is common on higher-end Scottsdale homes. It is brittle underfoot, so we walk it carefully and replace broken pieces with matching tiles.' },
    ],
    nearby: ['Phoenix', 'Tempe', 'Mesa'],
  },
  {
    city: 'Mesa',
    slug: 'mesa-az',
    img: 'mesa',
    repairFirst: true,
    metaDescription: 'Roof repair and replacement in Mesa, AZ: tile, flat, foam and shingle roofs. We find the leak, show you photos and quote in writing. Free estimate.',
    intro: 'Roof leaks in Mesa depend a lot on where you live: shingle and flat roofs in the older west and center, tile over aging underlayment in the east. We repair what can be saved and replace what can’t.',
    quick: {
      q: 'Do I need a roof repair or a new roof in Mesa?',
      a: 'A repair is usually enough when the damage is in one area and the rest of the roof is sound, such as a few broken tiles, a failed pipe flashing or a cracked spot on a flat roof. Replacement makes more sense when leaks show up in several places, shingles are curling across the roof, or the felt underlayment under a tile roof is past its usual 15 to 20 years in Arizona heat.',
    },
    facts: [
      { k: 'West & central', v: 'Shingle, flat' },
      { k: 'East Mesa', v: 'Tile' },
      { k: 'Felt life', v: '15–20 yrs' },
    ],
    repair: {
      heading: 'Roof repair in Mesa, by roof type',
      intro: 'The same ceiling stain can mean four different repairs. Here is what usually fails on each kind of Mesa roof, how it gets fixed, and when a repair stops making sense.',
      rows: [
        { roof: 'Tile', href: '/tile-roof-underlayment-replacement/', signs: 'Slipped or cracked tiles, stains after monsoon rain', fix: 'Replace broken tiles, clear the valley, patch the underlayment and flashing in that area', replace: 'Leaks in several areas, or original felt that is 15 to 20 years old. The tiles can often be reused.' },
        { roof: 'Flat & foam', href: '/foam-flat-roofing/', signs: 'Standing water, blisters, cracked coating, leaks near a parapet or drain', fix: 'Cut out wet foam, refill it, reseal around scuppers and drains, then recoat', replace: 'Foam or decking is wet across large areas' },
        { roof: 'Shingle', href: '/shingle-roofing/', signs: 'Missing shingles after wind, bare spots, granules in the gutter', fix: 'Replace the damaged shingles and reseal the flashing around pipes and vents', replace: 'Curling or bald shingles across the roof, or a roof of about 18 years or more' },
        { roof: 'Metal', href: '/metal-roof-replacement/', signs: 'Loose fasteners, open seams, rust at cut edges', fix: 'Replace fasteners, then reseal seams and flashing', replace: 'Rust-through or panels bent by wind' },
      ],
    },
    roofs: {
      heading: 'Older roofs in the west, newer tile in the east',
      paragraphs: [
        'Mesa grew from west to east. Central and west Mesa have many homes from the 1950s to 1980s with shingle roofs, flat roofs, or a mix of both. On these homes, leaks often start where a flat section meets a sloped one, so we check that joint first.',
        'Moving east, tile takes over. Tile sheds most of the rain, but the underlayment beneath it is what keeps the house dry. On a 1990s or early 2000s home that still has its first underlayment, the tiles can look perfect while the felt below is brittle and cracked.',
        'That is why we look under the tiles before we quote. If only one valley or one slope has failed, you should not have to pay for the whole roof.',
      ],
    },
    neighborhoods: [
      { name: 'Central & West Mesa', note: 'Homes from the 1950s to 1980s with shingle and flat roofs. Old layers and worn decking edges are worth checking before any re-roof.' },
      { name: 'Dobson Ranch', note: 'One of Mesa’s early planned communities, from the 1970s and 80s, with tile and shingle roofs. The association reviews exterior changes.' },
      { name: 'Las Sendas & Red Mountain', note: '1990s–2000s tile roofs, now due for underlayment checks. Las Sendas has its own architectural review committee.' },
      { name: 'Eastmark', note: 'Newer tile-roofed homes. Slipped tiles and flashing are the first things to check after a storm.' },
    ],
    local: [
      'The City of Mesa says you can replace a roof with the same type of material or better, as long as the manufacturer’s instructions are followed.',
      'If your home is historic, Mesa requires Planning approval first. The Planning Division is at 480-644-4726.',
      'Mesa’s online guide does not spell out when a re-roof needs a construction permit, so we check your job with Permit Services (480-644-4273) before work starts.',
      'In Las Sendas, exterior changes go to the Architectural Review Committee. In Dobson Ranch, association approval is separate from anything the city requires.',
    ],
    sources: [
      { label: 'City of Mesa residential construction FAQ', href: 'https://www.mesaaz.gov/Business-Development/Development-Services/Building-Permit-Plan-Review/Residential-Construction/Residential-Construction-FAQ' },
      { label: 'Las Sendas: modify my home', href: 'https://www.mylassendas.org/modify-my-home/' },
      { label: 'Dobson Ranch architectural guidelines', href: 'https://dobsonranchhoa.com/members/governing-documents/architectural-guidelines' },
    ],
    top: ['roof-repair', 'tile-roof-underlayment-replacement', 'roof-replacement'],
    faq: [
      { q: 'How much does roof repair cost in Mesa?', a: 'It depends on the roof type, how far the water has spread and how easy the area is to reach. Replacing a few tiles or one pipe flashing costs far less than rebuilding a valley or a section of underlayment. We photograph the problem and give you a written price before any work starts.' },
      { q: 'Can you repair a flat roof in Mesa without replacing it?', a: 'Often, yes. If the leak is in one area and the rest is dry, we can repair that spot and recoat it. If moisture has spread through the foam or decking, the wet sections have to come out first.' },
      { q: 'Can you repair a tile roof and keep my tiles?', a: 'Usually, yes. Concrete and clay tiles often outlast the underlayment below them. We lift the tiles in the problem area, repair the underlayment and flashing, and set the same tiles back, replacing any that are broken.' },
      { q: 'How do I know if my Mesa tile roof needs new underlayment?', a: 'If your home was built in the 1980s to 2000s and the roof has never been re-laid, the underlayment is likely past its 15 to 20 year lifespan. Ceiling stains after monsoon rain, damp attic insulation and slipped tiles are common signs.' },
      { q: 'Should I repair or replace an old shingle roof in Mesa?', a: 'If the shingles are curling, losing granules or more than about 18 years old, repairs tend to fail. For a newer roof with one damaged area, a repair is usually enough. We tell you which after an inspection.' },
      { q: 'Do I need a permit to replace my roof in Mesa?', a: 'Mesa’s residential FAQ says you can replace a roof with the same material type or better if you follow the manufacturer’s instructions, and that historic homes need Planning approval. It does not say when a construction permit applies, so confirm your job with Mesa Permit Services at 480-644-4273. We do that check for you before work starts.' },
      { q: 'Do I need HOA approval for a new roof in Mesa?', a: 'In many communities, yes. Las Sendas asks owners to apply to its Architectural Review Committee for exterior changes, and Dobson Ranch has its own approval process. Ask your association before work starts, even if you are reusing the same tiles.' },
      { q: 'Do you install metal roofs in Mesa?', a: 'Yes. Standing seam and stone-coated steel roofs work well in Mesa heat and monsoon wind. If you are in an HOA, we check the rules first.' },
    ],
    nearby: ['Gilbert', 'Tempe', 'Chandler', 'Queen Creek'],
  },
  {
    city: 'Gilbert',
    slug: 'gilbert-az',
    img: 'gilbert',
    metaDescription: 'Gilbert, AZ tile roof experts. Many 1990s–2000s Gilbert roofs need new underlayment now. Tile, metal and shingle roofs, HOA approvals handled. Free estimate.',
    intro: 'Most Gilbert homes were built during the 1990s and 2000s boom, which means thousands of tile roofs now have underlayment at or past its Arizona lifespan.',
    quick: {
      q: 'Does my Gilbert tile roof need new underlayment?',
      a: 'If your Gilbert home was built in the 1990s or 2000s and the roof has never been re-laid, the felt underlayment is likely 20 or more years old, past the 15 to 20 years it typically lasts in Arizona. The tiles usually still look fine. A free estimate checks the underlayment from the attic and under a few lifted tiles.',
    },
    facts: [
      { k: 'Built mostly', v: '1990s–2000s' },
      { k: 'Common roof', v: 'Tile' },
      { k: 'Permits', v: 'Town' },
    ],
    roofs: {
      heading: 'A boom-era town with boom-era roofs',
      paragraphs: [
        'Gilbert grew from a small farm town to one of the largest towns in the country in about twenty years. Nearly all of that growth came with concrete tile roofs over felt underlayment.',
        'That felt is now the weak point. It dries out and cracks in the heat while the tiles above still look new. This is the most common roof repair need in Gilbert today, and the fix usually reuses your existing tiles.',
      ],
    },
    neighborhoods: [
      { name: 'Val Vista Lakes', note: 'Lake community from the late 1980s and 90s, with tile roofs now on original or once-repaired underlayment.' },
      { name: 'Power Ranch', note: '2000s tile roofs approaching 20 years, with HOA rules on tile color and profile.' },
      { name: 'Morrison Ranch', note: '2000s homes with design guidelines that cover roof color and materials.' },
      { name: 'Seville', note: 'Golf community from the 2000s with tile roofs entering the underlayment-replacement window.' },
    ],
    local: [
      'Gilbert is a town, not a city, so building permits come from the Town of Gilbert. We confirm what your job needs and handle it.',
      'Most Gilbert neighborhoods have HOAs with approved tile color lists. An underlayment replacement that reuses your tiles keeps the look unchanged.',
    ],
    top: ['tile-roof-underlayment-replacement', 'roof-replacement', 'roof-inspection'],
    faq: [
      { q: 'Why are so many Gilbert tile roofs leaking now?', a: 'Most Gilbert homes were built in the 1990s and 2000s with felt underlayment under concrete tile. That felt usually lasts 15 to 20 years in Arizona heat, so many roofs have reached the age where it cracks and lets water through.' },
      { q: 'Will my Gilbert HOA let me reuse my tiles?', a: 'Reusing your existing tiles keeps the roof looking the same, so approval is usually simple. A full re-tile in a new color typically needs HOA approval first. We check your HOA’s rules.' },
      { q: 'Do I need a permit for roof work in Gilbert?', a: 'Many re-roof jobs in Gilbert need a permit from the Town of Gilbert, depending on scope. We check and pull it when required.' },
      { q: 'How long does an underlayment replacement take on a Gilbert home?', a: 'Usually 3 to 5 working days for a typical single-family home. We only open as much roof as we can close the same day.' },
    ],
    nearby: ['Mesa', 'Chandler', 'Queen Creek'],
  },
  {
    city: 'Chandler',
    slug: 'chandler-az',
    img: 'chandler',
    metaDescription: 'Chandler, AZ roofing: tile underlayment replacement, roof repair and replacement for Ocotillo, Fulton Ranch and west Chandler homes. Licensed, free estimate.',
    intro: 'Chandler grew fast in the 1990s and 2000s, so most of its tile roofs are reaching the age where the underlayment fails.',
    quick: {
      q: 'How long do tile roofs last in Chandler?',
      a: 'The concrete tiles on Chandler homes can last 50 years or more, but the felt underlayment beneath them usually lasts 15 to 20 years in Arizona heat. For homes built in the 1990s and early 2000s, the underlayment is likely due for replacement even if the tiles look perfect.',
    },
    facts: [
      { k: 'Built mostly', v: '1990s–2000s' },
      { k: 'Common roof', v: 'Tile' },
      { k: 'Permits', v: 'City' },
    ],
    roofs: {
      heading: 'Tile roofs at the 20-year mark',
      paragraphs: [
        'Chandler’s tile neighborhoods were built in a short window, so many roofs on the same street reach the end of their underlayment life at the same time.',
        'West and downtown Chandler have older homes from the 1970s and 80s with shingle and tile roofs that may already be on their second roof, while Ocotillo and the south have newer tile in HOA communities.',
      ],
    },
    neighborhoods: [
      { name: 'Ocotillo', note: 'Lake and golf communities from the 1990s and 2000s with tile roofs and HOA design rules.' },
      { name: 'Fulton Ranch', note: '2000s tile roofs entering the underlayment-replacement window.' },
      { name: 'West & downtown Chandler', note: 'Older homes from the 1970s and 80s, with shingle and tile roofs often due for replacement.' },
      { name: 'Sun Lakes', note: 'The 55+ community just south of Chandler, with tile and low-slope roofs.' },
    ],
    local: [
      'Re-roofing permits in Chandler are issued by the City of Chandler. We confirm what your job needs and handle the permit and inspections.',
      'HOAs in Ocotillo, Fulton Ranch and other communities usually require approval for a change in tile color or profile.',
    ],
    top: ['tile-roof-underlayment-replacement', 'roof-repair', 'roof-replacement'],
    faq: [
      { q: 'My Chandler roof is about 20 years old. Should I replace it?', a: 'If it is tile, probably not the whole roof. The tiles often have decades left, and replacing just the underlayment while reusing them costs much less. If it is shingle, 18 to 22 years is the typical lifespan in Arizona, so replacement is likely near.' },
      { q: 'What are signs of underlayment failure in Chandler homes?', a: 'Stains on ceilings after monsoon storms, damp attic insulation, daylight through the roof deck, and slipped or cracked tiles. Many roofs show no outside signs at all.' },
      { q: 'Do you work in Sun Lakes?', a: 'Yes. We serve Sun Lakes and the communities around Chandler.' },
      { q: 'Is a permit required for roof work in Chandler?', a: 'Many re-roof jobs in Chandler require a permit, depending on the scope. We check and take care of it.' },
    ],
    nearby: ['Gilbert', 'Tempe', 'Mesa'],
  },
  {
    city: 'Tempe',
    slug: 'tempe-az',
    img: 'tempe',
    metaDescription: 'Tempe, AZ roofing for older homes and rentals: flat and foam roofs, shingle and tile replacement, leak repair. Licensed, 10-year warranty, free estimate.',
    intro: 'Tempe has some of the Valley’s older housing, with many 1960s to 1980s homes, flat roof sections, and a large share of rental properties.',
    quick: {
      q: 'What roof problems are common in Tempe homes?',
      a: 'Many Tempe homes date from the 1960s to 1980s and have flat or low-slope roof sections, older shingle roofs, or tile roofs that have been patched but never re-laid. Ponding water on flat roofs, cracked parapets and worn shingles are the most common problems in older Valley neighborhoods like these.',
    },
    facts: [
      { k: 'Many homes', v: '1960s–80s' },
      { k: 'Common roof', v: 'Flat, shingle' },
      { k: 'Permits', v: 'City' },
    ],
    roofs: {
      heading: 'Older roofs that have seen a lot of summers',
      paragraphs: [
        'Tempe filled in early, so a large share of its homes are 40 to 60 years old. Many have had several roofs, layered repairs, or additions with flat roof sections tied into pitched roofs, which is a common leak point.',
        'Rental homes are common near ASU and across north Tempe. For owners, a clear photo report and work scheduled around tenants makes roof decisions easier.',
      ],
    },
    neighborhoods: [
      { name: 'North Tempe & near ASU', note: 'Older homes and many rentals, often with flat or low-slope roof sections.' },
      { name: 'The Lakes', note: 'A 1970s lake community with tile and shingle roofs, many on their second or third roof.' },
      { name: 'South Tempe', note: '1970s–80s homes, including Warner Ranch, with tile roofs past their underlayment lifespan.' },
    ],
    local: [
      'Re-roofing permits in Tempe are handled through the City of Tempe. We confirm what your job needs and pull it.',
      'Rental property owners get a photo report they can review remotely, and we coordinate access with tenants.',
    ],
    top: ['foam-flat-roofing', 'roof-replacement', 'roof-repair'],
    faq: [
      { q: 'Why does my Tempe home leak where the flat roof meets the pitched roof?', a: 'That joint is one of the most common leak points on older homes with additions. Water collects where the two roof types meet. Fixing it usually means rebuilding the flashing and tie-in, not just sealing the surface.' },
      { q: 'Do you work with rental property owners in Tempe?', a: 'Yes. We send a photo report you can review from anywhere, give a written quote, and coordinate the work with your tenants.' },
      { q: 'Should I recoat or replace my Tempe flat roof?', a: 'If the roof is dry and firmly attached, a recoat is the lower-cost option. If there is ponding, wet insulation or widespread cracking, repairs or replacement come first. An inspection tells you which.' },
      { q: 'Is a permit needed for roof work in Tempe?', a: 'Many re-roof jobs in Tempe need a permit, depending on scope. We check and handle it.' },
    ],
    nearby: ['Phoenix', 'Mesa', 'Chandler'],
  },
  {
    city: 'Glendale',
    slug: 'glendale-az',
    img: 'valley',
    metaDescription: 'Glendale, AZ roof replacement and repair: older shingle and flat roofs, Arrowhead Ranch tile roofs, monsoon damage. Licensed, free estimate with photos.',
    intro: 'From mid-century homes near downtown Glendale to tile roofs in Arrowhead Ranch, Glendale roofs span decades of West Valley building.',
    quick: {
      q: 'What roof work do Glendale homes need most?',
      a: 'Older central and south Glendale homes often need a full replacement of aging shingle or flat roofs. Tile-roofed communities built in the 1980s to 2000s, such as Arrowhead Ranch, are reaching the age where underlayment replacement is due. Monsoon wind damage is the other common need in the West Valley.',
    },
    facts: [
      { k: 'Common roof', v: 'Tile, shingle' },
      { k: 'Region', v: 'West Valley' },
      { k: 'Permits', v: 'City' },
    ],
    roofs: {
      heading: 'Two kinds of Glendale roofs',
      paragraphs: [
        'South and central Glendale have many homes from the 1950s to 1980s. Shingle and flat roofs here are often near the end of their life and better replaced than patched again.',
        'North Glendale grew later with tile roofs in planned communities. Those roofs look solid from the street, but the felt underlayment under the tiles is the part that ages out.',
      ],
    },
    neighborhoods: [
      { name: 'Downtown & Catlin Court', note: 'Historic homes near downtown, where roof changes should respect the district’s character.' },
      { name: 'Central & South Glendale', note: 'Homes from the 1950s to 1980s with shingle and flat roofs, many due for replacement.' },
      { name: 'Arrowhead Ranch', note: '1980s–2000s tile roofs around the lakes and golf courses, with HOA design rules.' },
    ],
    local: [
      'Re-roofing permits in Glendale go through the City of Glendale. We confirm what your job needs and handle it.',
      'HOA communities in north Glendale, such as Arrowhead Ranch, usually require approval for a change in roof color or material.',
    ],
    top: ['roof-replacement', 'tile-roof-underlayment-replacement', 'monsoon-storm-damage'],
    faq: [
      { q: 'How long will a new shingle roof last in Glendale?', a: 'About 18 to 22 years for a quality architectural shingle in West Valley heat, longer with good attic ventilation and a light, heat-reflective color.' },
      { q: 'Do you repair monsoon damage in Glendale?', a: 'Yes. We secure the roof, document the damage with photos and measurements for your insurer, and make the permanent repair.' },
      { q: 'My Arrowhead Ranch roof looks fine. Why would it leak?', a: 'The tiles on Arrowhead Ranch homes can last decades, but the felt underlayment under them usually lasts 15 to 20 years. When it cracks, water gets through even though the tiles look perfect.' },
      { q: 'Do I need a permit for roof work in Glendale?', a: 'Many re-roof jobs in Glendale require a permit, depending on scope. We check and pull it for you.' },
    ],
    nearby: ['Peoria', 'Phoenix', 'Surprise'],
  },
  {
    city: 'Peoria',
    slug: 'peoria-az',
    img: 'peoria',
    metaDescription: 'Peoria, AZ roofing: tile underlayment and roof replacement for Vistancia, Fletcher Heights and Old Town homes. HOA approvals handled. Free estimate.',
    intro: 'Peoria stretches from older neighborhoods near Old Town to master-planned communities like Vistancia near Lake Pleasant, with tile roofs and HOA rules across most of it.',
    quick: {
      q: 'Do Peoria HOAs need to approve a roof replacement?',
      a: 'In most Peoria master-planned communities, such as Vistancia and Fletcher Heights, yes. HOA design guidelines usually control tile color and profile, and sometimes roof material, so a new roof or re-tile needs approval first. An underlayment replacement that reuses your existing tiles keeps the same look.',
    },
    facts: [
      { k: 'Common roof', v: 'Tile' },
      { k: 'HOAs', v: 'Most areas' },
      { k: 'Permits', v: 'City' },
    ],
    roofs: {
      heading: 'Mostly tile, mostly HOA',
      paragraphs: [
        'Most of Peoria was built from the 1990s on, with concrete tile roofs in planned communities. The oldest of those are past their underlayment lifespan, and the 2000s homes are close behind.',
        'Old Town Peoria and the neighborhoods around it have older homes with shingle and flat roofs that follow a different repair-or-replace timeline.',
      ],
    },
    neighborhoods: [
      { name: 'Old Town Peoria', note: 'Older homes with shingle and flat roofs, often ready for replacement.' },
      { name: 'Fletcher Heights', note: '2000s tile roofs in an HOA community, approaching the underlayment window.' },
      { name: 'Westwing Mountain', note: '2000s homes with tile roofs and HOA design guidelines.' },
      { name: 'Vistancia', note: 'Master-planned community from the 2000s onward, with detailed design rules.' },
    ],
    local: [
      'Re-roofing permits in Peoria are issued by the City of Peoria. We confirm what your job needs and handle it.',
      'Master-planned communities like Vistancia have architectural review that covers roof color, profile and material. We prepare the submittal.',
    ],
    top: ['tile-roof-underlayment-replacement', 'roof-replacement', 'roof-inspection'],
    faq: [
      { q: 'How do I get HOA approval for a new roof in Peoria?', a: 'Your HOA usually needs the product name, color and sometimes a sample. We put the submittal together with you, and work starts once it is approved.' },
      { q: 'My Peoria home was built in the 2000s. Is the roof due?', a: 'The tiles likely have decades left. The felt underlayment under them usually lasts 15 to 20 years in Arizona, so it may be near the end. A free estimate tells you where it stands.' },
      { q: 'Do you serve Vistancia and north Peoria?', a: 'Yes. We serve all of Peoria, including Vistancia and the communities near Lake Pleasant.' },
      { q: 'Is a permit required for roof work in Peoria?', a: 'Many re-roof jobs in Peoria need a permit, depending on scope. We check and pull it.' },
    ],
    nearby: ['Glendale', 'Surprise', 'Phoenix'],
  },
  {
    city: 'Surprise',
    slug: 'surprise-az',
    img: 'surprise',
    metaDescription: 'Surprise, AZ roofing: 2000s tile roofs now need underlayment checks. Tile, shingle and metal roofs, Sun City Grand and Marley Park. Licensed, free estimate.',
    intro: 'Surprise grew into one of the fastest-growing cities in the Valley during the 2000s, and its tile roofs are now reaching their first major maintenance age.',
    quick: {
      q: 'When do Surprise tile roofs need underlayment replacement?',
      a: 'Most Surprise homes were built in the 2000s, so their original felt underlayment is now around 15 to 25 years old, right in the range where it starts failing in Arizona heat. The tiles usually still look fine, so the first sign is often a ceiling stain after a monsoon storm. An inspection before monsoon season catches it early.',
    },
    facts: [
      { k: 'Built mostly', v: '2000s' },
      { k: 'Common roof', v: 'Tile' },
      { k: 'Permits', v: 'City' },
    ],
    roofs: {
      heading: 'A young city reaching its first roof cycle',
      paragraphs: [
        'Surprise added most of its homes in a single decade. That means whole neighborhoods of tile roofs with felt underlayment that is now aging at the same pace.',
        'Catching underlayment wear before the first leak keeps the fix simple: lift the tiles, replace the underlayment and flashing, and reset the same tiles.',
      ],
    },
    neighborhoods: [
      { name: 'Sun City Grand', note: '55+ community from the late 1990s and 2000s, with tile roofs past or near their underlayment lifespan.' },
      { name: 'Marley Park', note: '2000s homes with tile roofs and HOA guidelines.' },
      { name: 'Surprise Farms', note: '2000s tile roofs entering the underlayment-replacement window.' },
      { name: 'Original Town Site', note: 'Older homes with shingle and flat roofs.' },
    ],
    local: [
      'Re-roofing permits in Surprise are handled through the City of Surprise. We confirm what your job needs and handle it.',
      'Most Surprise communities, including Sun City Grand and Marley Park, have HOA rules for roof color and material.',
    ],
    top: ['tile-roof-underlayment-replacement', 'roof-inspection', 'monsoon-storm-damage'],
    faq: [
      { q: 'Do you work in Sun City Grand?', a: 'Yes. We serve Sun City Grand and all of Surprise, and we are used to working with community association rules.' },
      { q: 'My Surprise roof has no leaks. Should I still inspect it?', a: 'If your home was built in the 2000s, yes. Underlayment usually fails quietly. An inspection before monsoon season can catch it before the first leak damages ceilings.' },
      { q: 'Can I reuse my tiles?', a: 'In most cases, yes. Concrete tiles are durable, so we lift, stack and reset them over new underlayment and replace any broken ones with matches.' },
      { q: 'Is a permit required for roof work in Surprise?', a: 'Many re-roof jobs in Surprise need a permit, depending on scope. We check and take care of it.' },
    ],
    nearby: ['Peoria', 'Glendale', 'Phoenix'],
  },
  {
    city: 'Queen Creek',
    slug: 'queen-creek-az',
    img: 'queencreek',
    metaDescription: 'Queen Creek, AZ roofing: inspections for newer homes, monsoon damage repair, tile and metal roofs for homes and horse properties. Licensed, free estimate.',
    intro: 'One of the Valley’s newest and fastest-growing towns, where most roofs are young but monsoon storms and builder-grade installation still cause leaks.',
    quick: {
      q: 'Do newer Queen Creek roofs need inspections?',
      a: 'Yes. Even roofs under 10 years old can leak from builder-grade flashing, missed fasteners or monsoon wind damage. Inspecting a newer roof after big storms, and before any builder warranty runs out, keeps small problems from turning into ceiling repairs.',
    },
    facts: [
      { k: 'Built mostly', v: '2000s–2020s' },
      { k: 'Common roof', v: 'Tile' },
      { k: 'Permits', v: 'Town' },
    ],
    roofs: {
      heading: 'New roofs still need a second look',
      paragraphs: [
        'Most Queen Creek homes are newer, built from the 2000s to today. Their roofs are not old, but fast-paced building leaves room for flashing, valley and fastening mistakes that show up in the first few monsoon seasons.',
        'Queen Creek also has larger lots and horse properties with barns, shops and covered arenas, where metal roofs are a natural fit.',
      ],
    },
    neighborhoods: [
      { name: 'Harvest Queen Creek', note: 'Newer homes where post-storm inspections and builder-defect repairs are the usual needs.' },
      { name: 'Hastings Farms', note: '2010s tile roofs with HOA design rules.' },
      { name: 'Rural & horse properties', note: 'Larger lots with barns and outbuildings, a good fit for metal roofing.' },
    ],
    local: [
      'Queen Creek is a town that spans parts of Maricopa and Pinal counties. Building permits inside town limits come from the Town of Queen Creek, and we handle them.',
      'Most newer subdivisions have HOA design guidelines for roof color and material.',
    ],
    top: ['roof-inspection', 'monsoon-storm-damage', 'roof-replacement'],
    faq: [
      { q: 'My Queen Creek home is new. Why is the roof leaking?', a: 'On newer homes, leaks usually come from flashing at walls and valleys, missed or loose fasteners, or tiles shifted by monsoon wind. These are often quick repairs once the source is found.' },
      { q: 'Do you install metal roofs on barns and outbuildings?', a: 'Yes. Metal roofing is a strong choice for barns, shops and covered structures on Queen Creek properties.' },
      { q: 'Should I get a roof inspection before my builder warranty ends?', a: 'Yes. An inspection before the warranty runs out gives you photos and a written report of any installation problems while the builder may still be responsible.' },
      { q: 'Do I need a permit for roof work in Queen Creek?', a: 'Many re-roof jobs need a permit from the Town of Queen Creek, depending on scope. We check and handle it.' },
    ],
    nearby: ['Gilbert', 'Mesa', 'Chandler'],
  },
];
