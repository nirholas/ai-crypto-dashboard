#!/usr/bin/env node
// Fetch the two data files the Hub reads from three.ws into public/:
//   nav-data.js    the site menu, which the Hub regroups into its nine domains
//   features.json  the page index, trimmed to the fields search and "New" use
// Runs before dev, build and test. A copy under 12 hours old is reused, and an
// old copy is kept if three.ws cannot be reached. `--force` always fetches.

import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://three.ws';
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
const MAX_AGE = 12 * 3600 * 1000;
const force = process.argv.includes('--force');

const jobs = {
	'nav-data.js': async (r) => {
		const text = await r.text();
		const mod = await import(`data:text/javascript,${encodeURIComponent(text)}`);
		if (!Array.isArray(mod.NAV_GROUPS) || !mod.NAV_GROUPS.length) throw new Error('the menu has no groups');
		return text;
	},
	'features.json': async (r) => {
		const data = await r.json();
		const sections = data.sections
			.map((s) => ({ pages: s.pages.filter((p) => p.job).map(({ path, title, description, added, job }) => ({ path, title, description, added, job })) }))
			.filter((s) => s.pages.length);
		if (!sections.length) throw new Error('the page index is empty');
		return JSON.stringify({ sections });
	},
};

mkdirSync(OUT, { recursive: true });
await Promise.all(
	Object.entries(jobs).map(async ([name, read]) => {
		const file = join(OUT, name);
		const have = existsSync(file);
		if (have && !force && Date.now() - statSync(file).mtimeMs < MAX_AGE) return;
		try {
			const r = await fetch(`${SITE}/${name}`, { signal: AbortSignal.timeout(20000) });
			if (!r.ok) throw new Error(`HTTP ${r.status}`);
			writeFileSync(file, await read(r));
			console.log(`synced ${name}`);
		} catch (err) {
			if (!have) {
				console.error(`Could not fetch ${SITE}/${name}: ${err.message}`);
				process.exitCode = 1;
			} else console.warn(`Kept the saved ${name}: ${err.message}`);
		}
	}),
);
