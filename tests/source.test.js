import { describe, it, expect } from 'vitest';
import { SITE, assistantEmbed, frameSrc, sitePath, siteUrl } from '../src/hub/source.js';

const ID = '66d2b010-188a-451d-a844-c17c79aca496';
const picks = [{ id: ID, href: `/m/${ID}`, glb: `${SITE}/cdn/a.web.glb` }];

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

describe('what a tab frames', () => {
	it('is the real page locally', () => {
		expect(frameSrc('/markets', { hosted: false })).toBe('/markets');
	});
	it('is the public embed for a pick when hosted, with or without a query', () => {
		const u = new URL(frameSrc(`/m/${ID}`, { hosted: true, title: 'A & B', picks }));
		expect(frameSrc(`/m/${ID}/?x=1`, { hosted: true, picks })).toContain('/forge/embed?');
		expect(u.origin + u.pathname).toBe(`${SITE}/forge/embed`);
		expect(Object.fromEntries(u.searchParams)).toEqual({ src: picks[0].glb, title: 'A & B' });
	});
	it('is nothing for a page that refuses to be framed', () => {
		expect(frameSrc('/markets', { hosted: true, picks })).toBe(null);
		expect(frameSrc(`/m/${ID.replace('6', '7')}`, { hosted: true, picks })).toBe(null);
	});
	it('pins the assistant to the host that docks it', () => {
		expect(new URL(assistantEmbed('https://demo.example')).searchParams.get('targetOrigin')).toBe('https://demo.example');
	});
});
