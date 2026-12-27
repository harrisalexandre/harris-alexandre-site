// O idioma vem do <html lang> da página: / (pt-BR), /en/, /es/, /fr/ e /ru/.
// Para criar outro idioma: src/data.xx.js, xx/index.html, uma linha em IDIOMAS e outra no vite.config.js.
import * as pt from './data.pt.js';
import * as en from './data.en.js';
import * as es from './data.es.js';
import * as fr from './data.fr.js';
import * as ru from './data.ru.js';

export const IDIOMAS = [
  { lang: 'pt-BR', nome: 'Português', href: '/', d: pt },
  { lang: 'en', nome: 'English', href: '/en/', d: en },
  { lang: 'es', nome: 'Español', href: '/es/', d: es },
  { lang: 'fr', nome: 'Français', href: '/fr/', d: fr },
  { lang: 'ru', nome: 'Русский', href: '/ru/', d: ru },
];

export const idioma = IDIOMAS.find((i) => i.lang === document.documentElement.lang) || IDIOMAS[0];
export const asset = (p) => import.meta.env.BASE_URL + p;

// O que o idioma não define (links, redes) vem do português.
const d = { ...pt, ...idioma.d };
export const { WA, MAIL, ui, nav, competencias, infos, servicos, outros, indicadores, redes, formacao } = d;

// Cases: imagens e links são do português; o idioma troca só os textos.
// slides: [título, legenda, vídeo?, capa?]
export const cases = !d.casesTxt ? pt.cases : pt.cases.map((c) => {
  const { slides, ...txt } = d.casesTxt[c.id];
  return {
    ...c, ...txt,
    slides: c.slides.map((s, i) => {
      const [t, leg, video, img] = slides[i];
      return { ...s, t, d: leg, ...(video && { video, img }) };
    }),
  };
});
