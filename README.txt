# Landing Page - Comedouros para Pets

## Como usar
1. Extraia o ZIP.
2. Abra `index.html` no navegador (clique duas vezes).
3. Para publicar, envie a pasta inteira para seu servidor/hosting.

## Onde editar rápido
- WhatsApp: `script.js` -> `WHATSAPP_NUMBER` e também os links `wa.me` no HTML (procure por `5500000000000`).
- Telefone/E-mail: `index.html` (topbar e contato).
- Fotos: coloque suas imagens em `assets/` e mantenha os mesmos nomes (ou troque os `src` no HTML).
- Vídeo: em `index.html`, troque `VIDEO_ID_AQUI` pelo ID do YouTube.

## Catálogo
- Os itens ficam na seção `#catalogo`.
- Cada item tem `data-tags="..."` (ex.: `caes elevado inox`).
- Os filtros e busca usam essas tags e o texto do card.

## Tamanhos
- A tabela de tamanhos fica na seção `#tamanhos`.
- Edite as linhas P/M/G e coloque seus valores (altura, capacidade, indicação).


## Fotos extras do catálogo (Topo + Lateral)
- Ao clicar na imagem de um item do catálogo, abre um visor com 3 fotos: **frente**, **topo** e **lateral**.
- Para cada item, coloque as imagens extras em `assets/` seguindo o padrão:
  - `produto-1-top.jpg` e `produto-1-side.jpg`
  - `produto-2-top.jpg` e `produto-2-side.jpg` ...
- Se preferir outros nomes, edite no `index.html` os atributos `data-top` e `data-side` do botão da imagem do produto.

## Instagram
- O link do Instagram está no `script.js` em `CONFIG.instagramUrl`.
