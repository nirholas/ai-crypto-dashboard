// Reads the /api/chat event stream.

/**
 * Split a server-sent-events buffer into parsed `data:` JSON events, keeping
 * the unfinished tail for the next read. Comments, non-JSON data and empty
 * frames are dropped. Matches the /api/chat frame format.
 */
export function parseSse(buffer) {
	const events = [];
	let rest = String(buffer || '');
	let sep;
	while ((sep = rest.indexOf('\n\n')) !== -1) {
		const frame = rest.slice(0, sep);
		rest = rest.slice(sep + 2);
		const data = frame
			.split('\n')
			.filter((l) => l.startsWith('data:'))
			.map((l) => l.slice(5).trim())
			.join('');
		if (!data) continue;
		try {
			events.push(JSON.parse(data));
		} catch {
			/* a comment or a non-JSON frame */
		}
	}
	return { events, rest };
}
