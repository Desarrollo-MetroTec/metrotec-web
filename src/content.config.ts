import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Los campos coinciden con .pages.yml: si se agrega uno alla, se agrega aca.
const novedades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/novedades' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    resumen: z.string().nullish(),
    imagen: z.string().nullish(),
    borrador: z.boolean().nullish(),
  }),
});

const avisos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/avisos' }),
  schema: z.object({
    texto: z.string(),
    enlace: z.string().nullish(),
    textoEnlace: z.string().nullish(),
    desde: z.coerce.date(),
    hasta: z.coerce.date(),
  }),
});

export const collections = { novedades, avisos };
