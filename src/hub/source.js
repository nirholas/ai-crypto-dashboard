// Where the tools come from, and what a tab may show. Pure, so tests/source.test.js can pin it.
//
// three.ws serves its pages with X-Frame-Options: SAMEORIGIN, so a tab can only
// frame the real tool when the Hub and the tool share an origin:
//
//   local   `npm run dev` proxies three.ws, so every tab is the real page
//   hosted  a static build on another domain. Models open in the public
//           three.ws embed; every other tool gets a card that links to it

export const SITE = 'https://three.ws';
const MODEL = /^\/m\/([0-9a-f-]{36})\/?$/i;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The address to use for a three.ws path: as is locally, absolute when hosted. */
export function siteUrl(path, hosted) {
	return hosted && /^\/(?!\/)/.test(path) ? SITE + path : path;
}

/** The inverse of siteUrl: the path a link stands for. */
export function sitePath(href) {
	const h = String(href || '');
	return h.startsWith(`${SITE}/`) ? h.slice(SITE.length) : h;
}

/** The model id in a `/m/<id>` path, or null. */
export function modelId(path) {
	const m = String(path || '').split(/[?#]/)[0].match(MODEL);
	return m && UUID.test(m[1]) ? m[1].toLowerCase() : null;
}

/** id -> { glb, poster } for the creations whose files the embed can load. */
export function modelIndex(payload) {
	const out = new Map();
	for (const c of Array.isArray(payload?.creations) ? payload.creations : []) {
		const glb = c?.web_glb_url || c?.glb_url;
		if (typeof c?.id !== 'string' || !UUID.test(c.id) || !/^https:\/\//.test(glb || '')) continue;
		out.set(c.id.toLowerCase(), { glb, poster: /^https:\/\//.test(c.preview_image_url || '') ? c.preview_image_url : '' });
	}
	return out;
}

/** What to frame for a tab, or null when the tab has to be a card. */
export function frameSrc(path, { hosted, title = '', models = new Map() }) {
	if (!hosted) return path;
	const model = models.get(modelId(path));
	if (!model) return null;
	const q = new URLSearchParams({ src: model.glb, title });
	if (model.poster) q.set('poster', model.poster);
	return `${SITE}/forge/embed?${q}`;
}

/** The embeddable three.ws assistant, for a host the chat API does not answer directly. */
export function assistantEmbed(origin) {
	const q = new URLSearchParams({
		mode: 'chat',
		bg: '#0a0a0a',
		accent: '#a78bfa',
		name: 'three.ws assistant',
		context: 'three.ws is a platform for 3D models, AI agents, trading on Solana, markets and DeFi. The visitor is looking at a demo of its Hub, a tabbed workspace over every tool.',
		targetOrigin: origin,
	});
	return `${SITE}/assistant-frame?${q}`;
}
