// Uso: node scripts/gerar-barbearias.mjs [slug ...]
// Gera uma página estática por barbearia em public/a/<slug>/index.html a partir de
// scripts/modelo-barbearia.dc.html (o mesmo modelo do artefato de design) e copia as imagens
// de scripts/barbearias-img para public/a/_img. As páginas ficam com noindex (ver README de public/a).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';

const MODELO = 'scripts/modelo-barbearia.dc.html';
const IMG_ORIGEM = 'scripts/barbearias-img';
const IMG_DESTINO = 'public/a/_img';

// id interno do modelo -> pasta em /a/
const LOJAS = {
  stylo: 'stylo-barbearia-kids',
  depra: 'depra-barber-club',
  maggios: 'maggios-barber',
  aqn: 'aqn-barbearia',
  andress: 'barbearia-do-andress',
  maragato: 'maragato-barbearia',
  reideespada: 'barbearia-rei-de-espada',
  soares: 'barbearia-soares',
  holy: 'the-holy-barbearia',
  rarus: 'rarus-barbearia-e-visagismo',
  offbox: 'off-box-barbearia',
  peritus: 'peritus-barbearia',
  n03: 'barbearia-03-de-novembro',
  rodeio: 'barbearia-rodeio',
  meb: 'salao-meb',
  mariana: 'mariana-kucera-estudio-de-beleza',
  raquel: 'raquel-jornada-cabeleireiros',
  king: 'barbearia-king',
  barao: 'barao-barbearia-classica',
  sanpablo: 'sanpablo-barbearia',
  domq: 'barbearia-dom-quixote',
};

// id do armazenamento do artefato -> arquivo em scripts/barbearias-img
const BLOBS = {
  '9f100d29ab47e996410adb50c176ef6e': 'andress_barbeiro.jpg', 'e37d5d7313fb4383acb894f30e086619': 'andress_corte.jpg',
  '100e2a6d1f225fb9fff856dc3d968ff6': 'depra_colagem.jpg', '0fa7c32758070e0888ad19d9b60a0be5': 'holy_perfil.jpg',
  'b3056ba1ce9afcdce7abf4663dee3381': 'maggios_fachada.jpg', '81a732f24b65e479f6bfe659bb226ba3': 'maggios_interior.jpg',
  'fbd7d2233702740efcc81306d6cc92dc': 'rarus_equipe.jpg', '20f7334d79e2e49f234e8cbddede6e93': 'rarus_retrato.jpg',
  '8d5c3bda8c03e3fcbaeb31a5dcc75b78': 'rei1.jpg', '70eed9c6e2e74991248578beb6fdfd9b': 'rei2.jpg',
  'bd87ea5d3f463599da6710bad7a132c6': 's_barba.jpg', '70f371f437564f0b329ac57674762855': 's_bw.jpg',
  'd217ccf7df3afc3890b5c878524c1d22': 's_cadeira.jpg', '71a3ffb4cad997a3bc818097096876a0': 's_dourada.jpg',
  '8782c3ec63e07ccb2a1d57792db7b3f7': 's_fade.jpg', '8594275cf2c1aee97f2c2f8e8ac6b386': 's_ferramentas.jpg',
  '9027f545786c8b2301cd2ccd26e7ddc3': 's_interior.jpg', '768371da44644d53ac1a74b4073bdf62': 's_longa.jpg',
  '6df1ae11223c7d976143b477d376a6c8': 's_maquinas.jpg', '12b5dd013575c502df4eaf32f55d7b2b': 's_navalha.jpg',
  '7ba297aaa6836ff119caf75cffb4eea2': 's_pente.jpg', 'ac8bd9a4c29182995a9f0c097b99f0f8': 's_tijolo.jpg',
  '79f063d0b0691b8e34d19eed83c6e438': 'soares_cadeira.jpg', '4fb7610043a6f5ff743b49874f9a421f': 'soares_fachada.jpg',
  '53905b7633da48543278db67c944bf11': 'soares_pole.jpg', 'f4e2e4929b520572bbdb34a2a0efcc5e': 'stylo_carrinho.jpg',
  'fd14c0d823c6880237a79fa645a68b53': 'stylo_marvel.jpg', '75fffb0788933c66b4cce532fd00d358': 'stylo_interior.jpg',
  '6d57a1b704b227f0dc6674db30d4d711': 'stylo_mascote.jpg',
  '6cea7258a7c42b0271c4873f8e9673c3': 'logo_andress.png', '9db72efd1136ca0a8ecb10513f50eb5b': 'logo_aqn.png',
  'daf92c130572540f8e89d1f41e7ac860': 'logo_depra.png', 'f08537e785f26089f517624674139717': 'logo_holy.png',
  '4aff9b7f2a711d68b3d88af19939cbd9': 'logo_maggios.png', '7334c23187113b534e23f48fde069cca': 'logo_maragato.png',
  '8f4c892f342df4ef7430dcb02f1ca202': 'logo_offbox.png', 'b632934ae83f523dd653e64dbc43238a': 'logo_rarus.png',
  '91c792d3670e3870caf86879c0463b95': 'logo_reideespada.png', '764ed2bb674b782547971b6d589b881c': 'logo_soares.png',
  'bf56bcbd7aee3aa6ccf41cb8c3e07ecc': 'logo_stylo.png',
  '4717efdbc12773dbddb35bccb1abee0a': 'lg_peritus.png',
  '291f3de2d68bc270fb3f62d6614f8e8c': 'lg_n03.png',
  '515c74ec250f01249aac65449d6ec89c': 'lg_rodeio.png',
  '18289e7d40c53f176467529800fd6738': 'lg_meb.png',
  'c7edcc0991077a33162db3d3728a8c1d': 'lg_mariana.png',
  '22a9e715528ecd30b6c3dbfe4221e5b3': 'lg_raquel.png',
  '6ecb6ef976e89e23fb18da2055595461': 'lg_king.png',
  'eb5b61e21bb6fb30f011c4c2a9d115cf': 'lg_barao.png',
  '1c0e2e4f1b4ae315937d91e7f5e6f2bd': 'lg_sanpablo.png',
  'e72b61c1789b7af12d148cfcecac8a14': 'lg_domq.png',
  'ad0b377e343845fa2ad4073e9d2989f3': 'pe_recepcao.jpg',
  'bc79e24c8128eb9e2492dff3d268cc8f': 'pe_estante.jpg',
  '9bd5d434450b76363309de1cbf89a958': 'pe_cadeira.jpg',
  '1dd0fa2e15c9b4af303631e1afe0a466': 'n3_interior.jpg',
  '44c491676595b26b151d560f0cbc9915': 'n3_cacheado.jpg',
  '2045d43f67ed01b21ff3e878f9f3b993': 'n3_fade.jpg',
  'df4e3597fef58f7ac9b6d95307c892b2': 'ro_fachada.jpg',
  '5099f37c349ec1cdc03d623ebfc99b1d': 'ro_fogo.jpg',
  '5149a903f5d99b9853c523dcf6a5a6a5': 'ro_cacheado.jpg',
  'faf454c55c0b4ed000f39566359240ff': 'me_cacheada.jpg',
  '99f25d466eab3224b0812e49c3e500c9': 'me_noiva.jpg',
  '6b3305eec1c334774dbff9f4f69ea86e': 'me_massagem.jpg',
  'e7c248284f82cee392b5489d04ee8d6b': 'mk_liso.jpg',
  '1692fbcdb636ee89584fc27a95fc164f': 'mk_loiro.jpg',
  'd4c8e8b72c7af23a6122436509b07800': 'mk_ruivo.jpg',
  '20e841466cb30bfeb4519bdafec99d03': 'rj_castanho.jpg',
  '656f997e154f34830ff428ae6336c0ab': 'rj_loira.jpg',
  '3f2f130615310d8fd12d11ad9c521f69': 'rj_noiva.jpg',
  '808938b9cb8e3c3575075085165291bf': 'ki_parede.jpg',
  'df80f2fcb8111dfcecdbeef2649f7413': 'ki_salao.jpg',
  'a966df265b16b5c05eea6ef907595409': 'ki_cliente.jpg',
  '0d83300b36d54150082f8007c0f6ec04': 'ba_pompadour.jpg',
  'efdc737399c4f7c0ee81e631b2e6010f': 'ba_flat.jpg',
  '9254394a20be7a537007506494f8386a': 'ba_poste.jpg',
  '135e5cc559f1b2539d3a35883e7c775c': 'sp_barba.jpg',
  'ca37f303b4fdb2b91b74c2099fee67c1': 'sp_tesoura.jpg',
  '8922cd0c3c9dcb25660b2b78177d8b75': 'sp_pente.jpg',
  '214ff12d5a1e1aa8f8d018c4d72b07e9': 'dq_fade.jpg',
  '8fd677f24381111d02e40ff8e32745b7': 'dq_barbeiros.jpg',
  '2d3c4365d97762f3f4fcbbcf689f8885': 'dq_pompadour.jpg',
  'dbd55c1c6a2c06e4c259509c86489439': 's_interior.jpg',
  'e7d5052fc087d56045f99f59bc3afe6a': 's_longa.jpg',
  '7e25a78e26b035b81bb022b18dbef626': 's_navalha.jpg',
  '745adb7dc119d995f9b68219e204a939': 's_cadeira.jpg',
  'db3693dcb3e6ef099b825949ba85f62e': 's_tijolo.jpg',
  '435ae0c2e33e0cd3cd5b41ba593beac7': 's_maquinas.jpg',
  '5ec96a2318171a0eb9cbc3b09ae2986c': 's_ferramentas.jpg',
  'a07ed9251567658fbe2d3bbf2efae791': 's_pente.jpg',
  '765340be82d9b07c106c2627c9b8297d': 'map_peritus.jpg',
  'c2eacfcdef8b9df95fac88e92ccf38a3': 'map_n03.jpg',
  'c21155d6248da6598e544b1e0d72fdff': 'map_rodeio.jpg',
  '64a4b06c16dadaf7228d6ebc40b16957': 'map_meb.jpg',
  '1233ec6803e7a1955b3570eda9db0d93': 'map_mariana.jpg',
  'b17aaf409ead3b3e9f7baa447bf73dd3': 'map_raquel.jpg',
  '14acb4b05fe4f556dae046cd130d1b53': 'map_king.jpg',
  '1179799f038cd6b111155c13efce78f4': 'map_barao.jpg',
  '1118999be511be29309eb6a871a8d396': 'map_sanpablo.jpg',
  '14e416f38e5033529f755e21ec5dda8e': 'map_domq.jpg',
  'b2d7c342670c628d61d6d1838f4749d9': 'map_stylo.jpg',
  'cb6a6cee28991ff3fc2033990ca8473e': 'map_depra.jpg',
  'b62c55a6dc63ede88d0c391e789ea80c': 'map_maggios.jpg',
  '032f596e049af0d7034fcdf3c44a7d7d': 'map_aqn.jpg',
  'da1d858dc558d4c804a98ce89db7d168': 'map_andress.jpg',
  'd6060296837a9da31b3d835f1866e5a5': 'map_maragato.jpg',
  'ab51790adf239d82f4b061ef93aba933': 'map_reideespada.jpg',
  '5531f1c8446f2901629522c66d4b9140': 'map_soares.jpg',
  'd13f56c75ca91dcb95f790aef4223485': 'map_holy.jpg',
  'ced40f5a678de584e44fa0d0aae3517f': 'map_rarus.jpg',
  'a44bf83b6339fda170c4c16f38aee555': 'map_offbox.jpg',
};

const html = readFileSync(MODELO, 'utf8');
const entre = (a, b, de = html) => { const i = de.indexOf(a); const j = de.indexOf(b, i + a.length); return de.slice(i + a.length, j); };
const helmet = entre('<helmet>', '</helmet>');
const corpo = entre('<x-dc>', '</x-dc>').replace(/<!--[\s\S]*?-->/g, '');
const scriptTxt = html.slice(html.indexOf('>', html.indexOf('data-dc-script')) + 1, html.lastIndexOf('</script>'));

const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pega = (escopo, caminho) => caminho.split('.').reduce((o, k) => (o == null ? o : o[k]), escopo);

// motor mínimo para os comandos do modelo: {{valor}}, <sc-for list as>, <sc-if value>
function renderiza(txt, escopo) {
  let saida = '';
  let resto = txt;
  const abre = /<sc-(for|if)\b([^>]*)>/;
  for (;;) {
    const m = abre.exec(resto);
    if (!m) { saida += buracos(resto, escopo); break; }
    saida += buracos(resto.slice(0, m.index), escopo);
    let prof = 1, pos = m.index + m[0].length;
    const tag = /<(\/?)sc-(?:for|if)\b/g;
    tag.lastIndex = pos;
    let t;
    while ((t = tag.exec(resto))) { prof += t[1] ? -1 : 1; if (prof === 0) break; }
    const interno = resto.slice(pos, t.index);
    const fim = resto.indexOf('>', t.index) + 1;
    const attr = (n) => { const a = new RegExp(`${n}="([^"]*)"`).exec(m[2]); return a ? a[1] : ''; };
    const ref = (s) => s.replace(/^\{\{\s*|\s*\}\}$/g, '');
    if (m[1] === 'for') {
      const lista = pega(escopo, ref(attr('list'))) || [];
      const nome = attr('as');
      lista.forEach((item, i) => { saida += renderiza(interno, { ...escopo, [nome]: item, $index: i }); });
    } else if (pega(escopo, ref(attr('value')))) {
      saida += renderiza(interno, escopo);
    }
    resto = resto.slice(fim);
  }
  return saida;
}
const buracos = (txt, escopo) => txt.replace(/\{\{\s*([\w$.]+)\s*\}\}/g, (_, c) => esc(pega(escopo, c)));

const Componente = new Function('DCLogic', `${scriptTxt}; return Component;`)(class { constructor(p) { this.props = p || {}; } });

mkdirSync(IMG_DESTINO, { recursive: true });
const usadas = new Set();
const filtro = process.argv.slice(2);
for (const [id, pasta] of Object.entries(LOJAS)) {
  if (filtro.length && !filtro.includes(pasta) && !filtro.includes(id)) continue;
  const vals = new Componente({ shop: id }).renderVals();
  let pagina = renderiza(corpo, vals).replace(/\/_blob\/([0-9a-f]{32})/g, (_, b) => {
    const arq = BLOBS[b];
    if (!arq) throw new Error(`Imagem sem arquivo: ${b} (${id})`);
    usadas.add(arq);
    return `/a/_img/${arq}`;
  });
  const bg = (/--bg:(#[0-9a-fA-F]{3,8})/.exec(vals.vars) || [])[1] || '#000';
  const doc = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#000000">
<title>${esc(vals.nomeCompleto)} · ${/Santiago/.test(vals.cidadeLinha + vals.end2) ? 'Santiago' : 'Santa Maria'}</title>
${helmet.trim()}
<style>html{background:${bg};overscroll-behavior-x:none}body{overflow-x:hidden;overscroll-behavior-x:none;background:${bg};width:100%}</style>
</head>
<body>
${pagina.trim()}
</body>
</html>
`;
  mkdirSync(`public/a/${pasta}`, { recursive: true });
  writeFileSync(`public/a/${pasta}/index.html`, doc);
  console.log(`public/a/${pasta}/index.html  (${(doc.length / 1024).toFixed(0)} KB)`);
}
for (const arq of usadas) { if (existsSync(`${IMG_ORIGEM}/${arq}`)) copyFileSync(`${IMG_ORIGEM}/${arq}`, `${IMG_DESTINO}/${arq}`); else throw new Error(`Falta ${arq}`); }
console.log(`${usadas.size} imagens em ${IMG_DESTINO}`);
