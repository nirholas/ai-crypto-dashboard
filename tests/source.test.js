import { describe, it, expect } from 'vitest';
import { SITE, assistantEmbed, frameSrc, modelId, modelIndex, sitePath, siteUrl } from '../src/hub/source.js';

const ID = '66d2b010-188a-451d-a844-c17c79aca496';
const creation = { id: ID, web_glb_url: `${SITE}/cdn/a.web.glb`, glb_url: `${SITE}/cdn/a.glb`, preview_image_url: `${SITE}/cdn/a.jpg` };

describe('links', () => {
	it('stay as paths locally and point at three.ws when hosted', () => {
		expect(siteUrl('/forge', false)).toBe('/forge');
		expect(siteUrl('/forge?prompt=a', true)).toBe(`${SITE}/forge?prompt=a`);
		expect(siteUrl('https://cdn.example/a.jpg', true)).toBe('https://cdn.example/a.jpg');
	});
	it('turn back into the path a tab opens', () => {
		expect(sitePath(`${SITE}/forge?prompt=a`)).toBe('/forge?prompt=a');
		expect(sitePath('/forge')).toBe('/forge');
		expect(sitePath('https://three.ws.evil.example/forge')).toBe('https://three.ws.evil.example/forge');
	});
});

describe('models', () => {
	it('reads an id only from a model page', () => {
		expect(modelId(`/m/${ID}`)).toBe(ID);
		expect(modelId(`/m/${ID.toUpperCase()}/?x=1`)).toBe(ID);
		for (const bad of ['/m/nope', '/forge', `/m/${ID}/edit`, '', null, undefined]) expect(modelId(bad), String(bad)).toBe(null);
	});
	it('indexes creations that have a file, preferring the web version', () => {
		const m = modelIndex({ creations: [creation, { id: ID.replace('6', '7') }, { id: 'x', glb_url: 'https://a/b.glb' }, null] });
		expect([...m]).toEqual([[ID, { glb: creation.web_glb_url, poster: creation.preview_image_url }]]);
		expect(modelIndex(null).size).toBe(0);
		expect(modelIndex({ creations: [{ id: ID, glb_url: 'javascript:alert(1)' }] }).size).toBe(0);
	});
});

describe('what a tab frames', () => {
	const models = modelIndex({ creations: [creation] });
	it('is the real page locally', () => {
		expect(frameSrc('/markets', { hosted: false })).toBe('/markets');
	});
	it('is the public embed for a known model when hosted', () => {
		const u = new URL(frameSrc(`/m/${ID}`, { hosted: true, title: 'A & B', models }));
		expect(u.origin + u.pathname).toBe(`${SITE}/forge/embed`);
		expect(Object.fromEntries(u.searchParams)).toEqual({ src: creation.web_glb_url, title: 'A & B', poster: creation.preview_image_url });
	});
	it('is nothing for a page that refuses to be framed', () => {
		expect(frameSrc('/markets', { hosted: true, models })).toBe(null);
		expect(frameSrc(`/m/${ID.replace('6', '7')}`, { hosted: true, models })).toBe(null);
	});
	it('pins the assistant to the host that docks it', () => {
		expect(new URL(assistantEmbed('https://demo.example')).searchParams.get('targetOrigin')).toBe('https://demo.example');
	});
});
