// Credits for third-party photos (Wikimedia Commons). Author and license as listed on each file page.
import type { ImageMetadata } from 'astro';
import ahwatukee from '../assets/photos/az/ahwatukee-hero.jpg';
import roofer from '../assets/photos/az/roofer-installing-tile.jpg';
import clayTile from '../assets/photos/az/clay-tile-rooftop.jpg';
import chandlerAerial from '../assets/photos/az/chandler-aerial.jpg';
import desertBreeze from '../assets/photos/az/chandler-desert-breeze.jpg';
import chaparral from '../assets/photos/az/scottsdale-chaparral-lake.jpg';
import mccormick from '../assets/photos/az/scottsdale-mccormick-ranch.jpg';
import scottsdale from '../assets/photos/az/scottsdale-saguaro.jpg';
import panorama from '../assets/photos/az/phoenix-panorama.jpg';
import kiwanis from '../assets/photos/az/tempe-kiwanis-lake.jpg';
import surprise from '../assets/photos/az/surprise-lake.jpg';
import peoria from '../assets/photos/az/peoria-old-town.jpg';
import olive from '../assets/photos/az/queen-creek-olive-grove.jpg';
import valVista from '../assets/photos/az/gilbert-val-vista-lakes.jpg';
import mesa from '../assets/photos/az/mesa-downtown.jpg';
import tileHome from '../assets/photos/tile-roof-home.jpg';
import sunset from '../assets/photos/desert-sunset.jpg';
import saguaro from '../assets/photos/phoenix-saguaro.jpg';
import brokenTiles from '../assets/photos/broken-roof-tiles.jpg';

export type PhotoCredit = {
  img: ImageMetadata;
  title: string; // original file title on Wikimedia Commons
  author: string;
  license: string;
  licenseUrl?: string; // omitted for public domain
  source: string; // Commons file page
  changes: string;
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
const BY_SA_4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BY_SA_3 = { license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BY_SA_2 = { license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' };
const BY_4 = { license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' };
const BY_3 = { license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const BY_2 = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' };
const CC0 = { license: 'CC0 1.0 (public domain dedication)', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const PD = { license: 'Public domain' };
const RESIZED = 'Cropped and resized for the web';

const entry = (img: ImageMetadata, file: string, author: string, lic: { license: string; licenseUrl?: string }, changes = RESIZED): PhotoCredit => ({
  img, title: file.replace(/\.jpe?g$/i, ''), author, ...lic, source: commons(file), changes,
});

export const photoCredits: PhotoCredit[] = [
  entry(ahwatukee, '231209-2 Ahwatukee and South Mountain.jpg', 'Hunter Trick (TrickHunter)', BY_SA_4, 'Cropped, resized and lightly softened'),
  entry(chandlerAerial, 'Chandler Arizona aerial.jpg', 'Chris J', BY_SA_2),
  entry(desertBreeze, '231119-11 Desert Breeze Lake.jpg', 'Hunter Trick (TrickHunter)', BY_SA_4),
  entry(chaparral, '231203-2 Chaparral Lake.jpg', 'Hunter Trick (TrickHunter)', BY_SA_4),
  entry(mccormick, '231203-5 McCormick Ranch Golf Club course and lake.jpg', 'Hunter Trick (TrickHunter)', BY_SA_4),
  entry(kiwanis, '231118-2 Kiwanis Lake.jpg', 'Hunter Trick (TrickHunter)', BY_SA_4),
  entry(scottsdale, 'Scottsdale, Arizona.jpg', 'Quintin Soloviev', BY_4),
  entry(saguaro, 'Saguaro cactus on Camelback Mountain.jpg', 'Quintin Soloviev', BY_4),
  entry(panorama, 'Phoenix Panorama From South Mountain (4892941298).jpg', 'Alan Stark', BY_SA_2),
  entry(clayTile, 'Green Valley rooftop.jpg', 'Ken Bosma', BY_2),
  entry(tileHome, 'A tile roof by RoofClaim.jpg', 'Sean1sposato', BY_SA_4),
  entry(sunset, 'Desert Sunset, Phoenix, AZ.jpg', 'Mwinog2777', BY_SA_4),
  entry(olive, 'Olive grove of the Queen Creek Olive Mill.jpg', 'Beyond My Ken', BY_SA_4),
  entry(peoria, 'Peoria-Old Town Peoria.jpg', 'Tony the Marine', BY_SA_3),
  entry(mesa, 'Downtown Mesa Arizona.jpg', 'Ixnayonthetimmay', BY_3),
  entry(surprise, 'Surprise Lake.jpg', 'RandomMainstream', CC0),
  entry(brokenTiles, 'Broken red roof tiles 3.jpg', 'W.carter', CC0),
  entry(valVista, 'Picture of lake front in Val Vista Lakes in Gilbert, Arizona, USA.jpg', 'Eustress', PD),
  entry(roofer, 'LeBlanc Roofing.jpg', 'National Institute for Occupational Safety and Health (NIOSH)', PD),
];
