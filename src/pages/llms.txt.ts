import type { APIRoute } from 'astro';
import { packagesData } from '$lib/data/packagesData';
import { mainNav } from '$lib/data/mainNav';
import { SITE_DESCRIPTION, SITE_NAME, TELEPHONE } from '$lib/seo/schema';

// Plain-text summary for AI assistants (https://llmstxt.org). Built from the same data as the site,
// so prices and services stay in sync with the pages.

const euro = (value: string | number) => `€${Number(String(value).replace(/,/g, '')).toLocaleString('en-US')}`;

export const GET: APIRoute = ({ site }) => {
	const url = (path: string) => new URL(path, site).href;
	const services = mainNav.flatMap((item) => item.submenu ?? []);

	const packages = packagesData
		.filter((item) => item.coverage.length)
		.map((item) => {
			const prices = item.coverage.map((c, i) => `${c.number}h ${euro(c.price)} (${item.includeList[i].join(', ')})`).join('; ');
			const addons = (item.additionalFeatures ?? []).map((f) => `${f.name} ${euro(f.price[0])}`).join(', ');
			return `- ${item.description}: ${prices}.${addons ? ` Add-ons: ${addons}.` : ''}`;
		})
		.join('\n');

	const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

- Based in: Prague, Czech Republic (Davidovičova 1675/2, 198 00 Praha)
- Works across: all of Europe; travel costs are included in every package
- Recent locations: Berlin, Barcelona, Vienna, Geneva, Basel, Stockholm, Frankfurt, Cologne, Gdańsk, Athens, Istanbul, Prague
- Clients include: DHL, Dell, Meta, Qualcomm, UNICEF, GE Vernova, Zscaler, Tanium, Redken, Korean Embassy in the Czech Republic
- Delivery: edited photos within three days; 30 express photos within 12 hours (add-on); vertical video reel on the same day
- Contact: hi@enreal.studio, ${TELEPHONE}

## Services

${services.map((s) => `- [${s.label}](${url(s.url)})`).join('\n')}

## Prices (EUR)

${packages}
- Custom: price on request, adapted to the event schedule and deliverables.

Full price list: ${url('/prices')}

## Pages

- [Portfolio](${url('/portfolio')}): conferences, brand events and institutional events across Europe
- [About](${url('/about')}): the team - Anton Filonenko and Dina Deykun (photography), Ihor (videography)
- [Prices](${url('/prices')})
`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
