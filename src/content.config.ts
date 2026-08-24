// Content layer Astro : la bio (story 2.1) reste éditable en Markdown, indépendamment du template.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bio = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/bio' }),
	schema: z.object({
		localisation: z.string().optional(),
		disponibilite: z.string().optional(),
	}),
});

export const collections = { bio };
