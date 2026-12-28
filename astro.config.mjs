// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The site lives at https://mayamrtr.github.io/portfolio
	site: 'https://mayamrtr.github.io',
	base: '/portfolio',
	trailingSlash: 'always',
});
