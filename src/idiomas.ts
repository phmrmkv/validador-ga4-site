export const inicio = { pt: '/', en: '/en/', es: '/es/' };
export type Idioma = keyof typeof inicio;
export type Rotas = Record<Idioma, string>;
export const nomes = { pt: 'Português', en: 'English', es: 'Español' };
export const idiomaDaPagina = (url: URL): Idioma => {
  const parte = url.pathname.split('/')[1];
  return parte === 'en' || parte === 'es' ? parte : 'pt';
};
export function tradutor(url: URL) {
  const idioma = idiomaDaPagina(url);
  return (pt: string, en: string, es: string) => ({ pt, en, es })[idioma];
}
