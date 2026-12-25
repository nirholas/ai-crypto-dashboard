// The models on Home, chosen by hand. Each is a real public creation from the
// three.ws Forge: `prompt` is what its maker typed and `glb` is its file. The
// pictures in made/<id>.webp are renders of those files, not the reference
// images the Forge generates on the way to a model.

import picks from './picks.json' with { type: 'json' };

/** [{ id, href, title, prompt, glb }], the first one shown largest. */
export const PICKS = picks.map((p) => ({ ...p, href: `/m/${p.id}` }));
