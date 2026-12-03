// Uso: node scripts/novo-cliente.mjs <id> --nome "..." --segmento "..." --cidade "..." --whatsapp 5555... --endereco "..." --horario "..."
// Cria public/prototipos/cliente-<id>/index.html a partir de public/prototipos/_modelo
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const [id, ...resto] = process.argv.slice(2);
if (!id) { console.error('Informe o id do cliente.'); process.exit(1); }
const opt = {};
for (let i = 0; i < resto.length; i += 2) opt[resto[i].replace(/^--/, '')] = resto[i + 1] ?? '';

const dest = `public/prototipos/cliente-${id}`;
if (existsSync(dest)) { console.error(`${dest} já existe; nada foi alterado.`); process.exit(1); }
cpSync('public/prototipos/_modelo', dest, { recursive: true });

const f = `${dest}/index.html`;
const campos = { NOME: 'nome', SEGMENTO: 'segmento', CIDADE: 'cidade', WHATSAPP: 'whatsapp', ENDERECO: 'endereco', HORARIO: 'horario' };
let h = readFileSync(f, 'utf8');
for (const [k, o] of Object.entries(campos)) h = h.replaceAll(`{{${k}}}`, opt[o] ?? '');
writeFileSync(f, h);
console.log(`Criado ${dest} → /prototipos/cliente-${id}/`);
