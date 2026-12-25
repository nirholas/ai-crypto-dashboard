import { defineConfig } from 'vite';

// Paths this repo serves itself. Everything else belongs to three.ws.
const LOCAL = String.raw`(?:$|\?|index\.html|src/|@|node_modules/|nav-data\.js|features\.json|favicon\.svg)`;

export default defineConfig({
	// Relative asset paths, so the build works at a domain root or in a subfolder.
	base: './',
	build: { target: 'es2022' },
	server: {
		port: 5180,
		proxy: {
			// Same origin as the Hub, so a tab can frame the real page.
			[`^/(?!${LOCAL})`]: {
				target: 'https://three.ws',
				changeOrigin: true,
				// A three.ws service worker must not take over localhost.
				bypass: (req, res) => {
					if (req.headers['service-worker'] !== 'script') return;
					res.statusCode = 404;
					res.end();
					return false;
				},
			},
		},
	},
});
