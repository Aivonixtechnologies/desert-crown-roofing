// Photo for each city key (cities.ts `img`). Alt text only names a place when the photo really shows it.
import type { ImageMetadata } from 'astro';
import ahwatukee from '../assets/photos/az/ahwatukee-hero.jpg';
import scottsdale from '../assets/photos/az/scottsdale-saguaro.jpg';
import eastvalley from '../assets/photos/az/chandler-aerial.jpg';
import clay from '../assets/photos/az/clay-tile-rooftop.jpg';
import chandler from '../assets/photos/az/chandler-desert-breeze.jpg';
import tempe from '../assets/photos/az/tempe-kiwanis-lake.jpg';
import valley from '../assets/photos/phoenix-saguaro.jpg';
import peoria from '../assets/photos/az/peoria-old-town.jpg';
import surprise from '../assets/photos/az/surprise-lake.jpg';
import queencreek from '../assets/photos/az/queen-creek-olive-grove.jpg';
import gilbert from '../assets/photos/az/gilbert-val-vista-lakes.jpg';
import mesa from '../assets/photos/az/mesa-downtown.jpg';

export const cityImages: Record<string, { src: ImageMetadata; alt: string; pos: string }> = {
  ahwatukee: { src: ahwatukee, alt: 'Tile-roofed homes in Ahwatukee, Phoenix, below South Mountain', pos: 'object-[60%_55%]' },
  scottsdale: { src: scottsdale, alt: 'Saguaro above Scottsdale, Arizona', pos: 'object-[50%_60%]' },
  eastvalley: { src: eastvalley, alt: 'Aerial view of tile-roofed neighborhoods in the Phoenix East Valley', pos: 'object-center' },
  clay: { src: clay, alt: 'Clay tile roof on an Arizona home', pos: 'object-[50%_60%]' },
  chandler: { src: chandler, alt: 'Desert Breeze Lake and surrounding neighborhoods in Chandler, Arizona', pos: 'object-center' },
  tempe: { src: tempe, alt: 'Kiwanis Lake and nearby homes in Tempe, Arizona', pos: 'object-[50%_40%]' },
  valley: { src: valley, alt: 'Saguaro above the Phoenix Valley at sunset', pos: 'object-[50%_25%]' },
  peoria: { src: peoria, alt: 'Old Town Peoria, Arizona', pos: 'object-[50%_65%]' },
  surprise: { src: surprise, alt: 'Surprise Lake in Surprise, Arizona', pos: 'object-[50%_55%]' },
  gilbert: { src: gilbert, alt: 'Lakefront homes with tile roofs in Val Vista Lakes, Gilbert, Arizona', pos: 'object-[50%_35%]' },
  mesa: { src: mesa, alt: 'Downtown Mesa, Arizona', pos: 'object-[50%_45%]' },
  queencreek: { src: queencreek, alt: 'Olive grove and mountains in Queen Creek, Arizona', pos: 'object-[50%_40%]' },
};
