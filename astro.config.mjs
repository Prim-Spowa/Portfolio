// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	vite: {
		server: {
			watch: {
				// Trunk (linter local) crée des dizaines de milliers de fichiers dans .trunk/tmp :
				// les surveiller bloque le démarrage du serveur de dev (timeout "transport invoke").
				ignored: ['**/.trunk/**'],
			},
		},
	},
});
