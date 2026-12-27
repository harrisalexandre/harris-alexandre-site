// Escolhe o idioma pela página: index.html (pt-BR) ou en/index.html (en).
import * as pt from './data.pt.js';
import * as en from './data.en.js';

export const EN = document.documentElement.lang === 'en';
export const t = (p, e) => (EN ? e : p);
export const asset = (p) => import.meta.env.BASE_URL + p;

const d = EN ? { ...pt, ...en } : pt;
export const { WA, MAIL, nav, competencias, infos, servicos, cases, outros, indicadores, redes, formacao } = d;
