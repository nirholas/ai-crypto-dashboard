/** A page title without the site name, or `fallback` when nothing is left. */
export function cleanTitle(raw, fallback) {
	const t = String(raw || '')
		.replace(/\s*[·|\u2013\u2014-]\s*three\.ws.*$/i, '')
		.replace(/^three\.ws\s*[·|\u2013\u2014-]\s*/i, '')
		.trim();
	return t || fallback;
}
