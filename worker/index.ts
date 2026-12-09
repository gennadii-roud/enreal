// Cloudflare Worker: serves the static Astro build (via the ASSETS binding) and handles the contact form.
// Only /api/* reaches this code (see run_worker_first in wrangler.toml); everything else is a static asset.

interface Env {
	ASSETS: Fetcher;
	RESEND_API_KEY: string;
}

interface ContactRequest {
	date?: unknown;
	email?: unknown;
	name?: unknown;
	location?: unknown;
	phone?: unknown;
	message?: unknown;
	packageDescription?: unknown;
	packagePrice?: unknown;
	packageCoverage?: unknown;
	packageAddons?: unknown;
}

const TO_EMAIL = 'hi@enreal.studio';
const FROM_EMAIL = 'Enreal <noreply@enreal.studio>';
const ALLOWED_ORIGINS = ['https://enreal.studio', 'https://www.enreal.studio'];
const MAX_FIELD = 200;
const MAX_MESSAGE = 5000;
const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

const json = (body: object, status = 200) =>
	new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/** Escapes text for safe use inside the HTML email body */
function escapeHtml(value: string) {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

/** Trims a string field and caps its length; anything that isn't a string becomes '' */
function text(value: unknown, max = MAX_FIELD) {
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function isAllowedOrigin(request: Request) {
	const origin = request.headers.get('Origin');
	if (!origin) return true; // Same-origin form posts from some browsers omit it
	const own = new URL(request.url).origin;
	return origin === own || ALLOWED_ORIGINS.includes(origin);
}

async function handleContact(request: Request, env: Env) {
	if (request.method !== 'POST') {
		return json({ success: false, error: 'Method not allowed' }, 405);
	}
	if (!isAllowedOrigin(request)) {
		return json({ success: false, error: 'Forbidden' }, 403);
	}

	let data: ContactRequest;
	try {
		data = await request.json();
	} catch {
		return json({ success: false, error: 'Invalid request' }, 400);
	}

	const email = text(data.email);
	const date = text(data.date);
	if (!date || !EMAIL_PATTERN.test(email)) {
		return json({ success: false, error: 'Please add your event date and a valid email address' }, 400);
	}

	const name = text(data.name);
	const location = text(data.location);
	const phone = text(data.phone);
	const message = text(data.message, MAX_MESSAGE);
	const packageDescription = text(data.packageDescription);
	const price = typeof data.packagePrice === 'number' && Number.isFinite(data.packagePrice) ? data.packagePrice : null;
	const coverage =
		data.packageCoverage && typeof data.packageCoverage === 'object' && 'number' in data.packageCoverage
			? text(String((data.packageCoverage as { number: unknown }).number), 10)
			: '';
	const addons = Array.isArray(data.packageAddons)
		? data.packageAddons
				.map((addon) => (addon && typeof addon === 'object' && 'name' in addon ? text(String(addon.name)) : ''))
				.filter(Boolean)
				.slice(0, 20)
		: [];

	const rows: [string, string][] = [
		['Name', name],
		['Email', email],
		['Phone', phone],
		['Event date', date],
		['Venue / City', location],
		['Message', message],
		['Package', packageDescription],
		['Coverage', coverage ? `${coverage}h` : ''],
		['Total price', price !== null ? `€${price.toLocaleString('en-US')}` : ''],
		['Add-ons', addons.join(', ')]
	];
	const html = rows
		.filter(([, value]) => value)
		.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value).replace(/\n/g, '<br>')}</p>`)
		.join('\n');

	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${env.RESEND_API_KEY}`
		},
		body: JSON.stringify({
			from: FROM_EMAIL,
			to: TO_EMAIL,
			reply_to: email,
			// Strip line breaks so the subject header can't be split
			subject: `New event inquiry from ${(name || email).replace(/[\r\n]+/g, ' ')}`,
			html
		})
	});

	if (!response.ok) {
		console.error('Resend API error', response.status, await response.text());
		return json({ success: false, error: 'The message could not be sent' }, 502);
	}

	return json({ success: true });
}

export default {
	async fetch(request, env) {
		const { pathname } = new URL(request.url);

		if (pathname === '/api/contact') {
			try {
				return await handleContact(request, env);
			} catch (err) {
				console.error('Contact form error', err);
				return json({ success: false, error: 'Server error' }, 500);
			}
		}

		if (pathname.startsWith('/api/')) {
			return json({ success: false, error: 'Not found' }, 404);
		}

		return env.ASSETS.fetch(request);
	}
} satisfies ExportedHandler<Env>;
