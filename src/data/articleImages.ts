// Featured photo for each article, keyed by the article's URL slug.
import type { ImageMetadata } from 'astro';
import roofer from '../assets/photos/az/roofer-installing-tile.jpg';
import clay from '../assets/photos/az/clay-tile-rooftop.jpg';
import aerial from '../assets/photos/az/chandler-aerial.jpg';
import sunset from '../assets/photos/desert-sunset.jpg';
import broken from '../assets/photos/broken-roof-tiles.jpg';
import crew from '../assets/photos/work/crew-on-roof.jpg';

export const articleImages: Record<string, { src: ImageMetadata; alt: string; tag: string }> = {
  'roof-replacement-cost-phoenix': { src: roofer, alt: 'Roofer installing concrete roof tiles on a stucco home', tag: 'Costs' },
  'tile-roof-underlayment-arizona': { src: clay, alt: 'Clay tile roof on an Arizona home', tag: 'Tile roofs' },
  'foam-vs-tile-vs-shingle-arizona': { src: aerial, alt: 'Aerial view of tile-roofed homes in the Phoenix East Valley', tag: 'Materials' },
  'pre-monsoon-roof-checklist': { src: sunset, alt: 'Saguaro against the Arizona sky at dusk', tag: 'Monsoon' },
  'insurance-monsoon-roof-damage': { src: broken, alt: 'Broken clay roof tiles', tag: 'Insurance' },
  'check-roofer-license-arizona': { src: crew, alt: 'Roofer working on a shingle roof', tag: 'Hiring' },
};

export const slugOf = (url: string) => url.replace(/\/+$/, '').split('/').pop() ?? '';
