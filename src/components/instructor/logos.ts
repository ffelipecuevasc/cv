/*
 * URL de los logos de Instructor (E210-I05, ADR-133). Los SVG se copian sin cambios: los de
 * tecnología van sobre la placa de ADR-069 y los de institución, sin placa (traen fondo propio).
 * `?no-inline` evita que Vite los incruste como data URI, como en TechnologyWall.astro.
 */
const technologies = import.meta.glob<string>('../../assets/technologies/*.svg', {
  eager: true,
  query: '?no-inline',
  import: 'default',
});
const institutions = import.meta.glob<string>('../../assets/institutions/*.svg', {
  eager: true,
  query: '?no-inline',
  import: 'default',
});

export function technologyLogoUrl(name: string): string {
  const url = technologies[`../../assets/technologies/${name}.svg`];
  if (!url) throw new Error(`Falta src/assets/technologies/${name}.svg`);
  return url;
}

export function institutionLogoUrl(name: string): string {
  const url = institutions[`../../assets/institutions/${name}.svg`];
  if (!url) throw new Error(`Falta src/assets/institutions/${name}.svg`);
  return url;
}
