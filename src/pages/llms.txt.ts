// AI-readable site summary (llms.txt). Generated from the same data as the site, so it never goes stale.
import type { APIRoute } from 'astro';
import { site, services, areas } from '../data/site';
import { cities } from '../data/cities';
import { homeFaq } from '../data/faq';

const posts = Object.values(
  import.meta.glob<{ frontmatter: { title: string; description: string }; url: string }>('./blog/*.md', { eager: true }),
);

export const GET: APIRoute = () => {
  const u = (p: string) => `${site.url}${p}`;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.legalName} is a licensed Arizona roofing contractor (${site.roc}, CR-42 dual residential and commercial roofing license) with ${site.yearsExperience} years of roofing experience. It replaces, repairs and inspects tile, metal, shingle and foam roofs for homeowners, businesses and HOAs across the Phoenix Valley, and gives a ${site.warrantyYears}-year workmanship warranty plus the manufacturer warranty on every roof.`,
    '',
    '## Key facts',
    `- License: Arizona Registrar of Contractors ${site.roc} (CR-42). Verify at https://azroc.gov/`,
    `- Experience: ${site.yearsExperience} years of roofing experience`,
    `- Warranty: ${site.warrantyYears}-year workmanship warranty plus manufacturer warranty, in writing`,
    '- Free roof inspection with a photo report and an itemized written quote',
    `- Financing: ${site.financingLive ? 'monthly payment plans available for qualified homeowners' : 'payment plans being set up; ask during the inspection'}`,
    `- Phone: ${site.phone} · Email: ${site.email} · Hours: ${site.hours}`,
    `- Service area: ${areas.flatMap((a) => a.cities).join(', ')}, Arizona`,
    '- Language: English',
    '',
    '## Services',
    ...services.map((s) => `- [${s.title}](${u(`/${s.slug}/`)}): ${s.short}`),
    '',
    '## City pages',
    ...cities.map((c) => `- [Roofing in ${c.city}, AZ](${u(`/areas/${c.slug}/`)}): ${c.quick.a}`),
    '',
    '## Guides',
    ...posts.map((p) => `- [${p.frontmatter.title}](${u(`${p.url}/`)}): ${p.frontmatter.description}`),
    '',
    '## Common questions',
    ...homeFaq.map((f) => `- ${f.q} ${f.a}`),
    '',
    '## Company pages',
    `- [About](${u('/about/')})`,
    `- [Warranty](${u('/warranty/')})`,
    `- [Financing](${u('/financing/')})`,
    `- [FAQ](${u('/faq/')})`,
    `- [Free inspection / contact](${u('/free-inspection/')})`,
    `- [Roof cost calculator](${u('/roof-cost-calculator/')})`,
    '',
  ];
  return new Response(lines.join('\n').replace(/([^:])\/{2,}/g, '$1/'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
