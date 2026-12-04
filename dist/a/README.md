# Protótipos de clientes

Cada pasta `<id>/` é um site independente (HTML estático) servido em `/a/<id>/`.
Ficam fora do Google (`noindex` e `robots.txt`) e fora do menu do site principal.

Criar um novo:

    node scripts/novo-cliente.mjs 4141215121 --nome "Clínica X" --segmento "Psicologia" --cidade "Santiago" --whatsapp 5555999999999

`_modelo/` é o ponto de partida; pode copiar e trocar à vontade por pasta.

## Barbearias de Santa Maria

`scripts/gerar-barbearias.mjs` gera as páginas das barbearias (uma pasta por nome em `/a/<nome-da-barbearia>/`)
a partir de `scripts/modelo-barbearia.dc.html` e das imagens em `scripts/barbearias-img`.
Depois de mudar o modelo ou os dados: `node scripts/gerar-barbearias.mjs && npm run build`.
As fotos vêm dos perfis do Instagram e do Unsplash; trocar pelas do cliente antes de qualquer uso real.
