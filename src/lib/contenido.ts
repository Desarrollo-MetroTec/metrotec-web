import { getCollection } from 'astro:content';

const ZONA = 'America/Argentina/Cordoba';

/** Fecha de hoy en Cordoba, como AAAA-MM-DD. */
export const hoy = () => new Intl.DateTimeFormat('sv-SE', { timeZone: ZONA }).format(new Date());

/** Las fechas del contenido llegan a medianoche UTC: se leen en UTC para no correr un dia. */
export const iso = (d: Date) => d.toISOString().slice(0, 10);

export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es-AR', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });

export async function novedadesPublicadas() {
  const todas = await getCollection('novedades', ({ data }) => !data.borrador);
  return todas.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}
