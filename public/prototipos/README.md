# Protótipos de clientes

Cada pasta `cliente-<id>/` é um site independente (HTML estático) servido em `/prototipos/cliente-<id>/`.
Ficam fora do Google (`noindex` e `robots.txt`) e fora do menu do site principal.

Criar um novo:

    node scripts/novo-cliente.mjs 4141215121 --nome "Clínica X" --segmento "Psicologia" --cidade "Santiago" --whatsapp 5555999999999

`_modelo/` é o ponto de partida; pode copiar e trocar à vontade por pasta.
