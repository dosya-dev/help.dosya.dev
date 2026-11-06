---
{
  "articleId": "hc-map-open-marker-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra um arquivo pelo marcador do mapa",
  "summary": "Identifique marcadores de foto, arquivo e pasta no mapa do dosya. Abra o item desejado em cada cliente e entenda agrupamentos e locais aproximados.",
  "category": "files",
  "articleSlug": "map-open-marker-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/mobile/app/map.tsx e apps/api/src/pages/api/map/pins.ts. O roteamento de marcadores em produção continua sem teste nesta revisão.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "abrir arquivo pelo marcador do mapa",
    "fluxos do mapa de fotos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f4d19c633fd9321ee6ec1d31376d94855b26f9dddc5e6dfd423afc99685a40a7"
}
---
Um marcador pode representar uma imagem raster, outro arquivo ou uma pasta. Confira o formato e a origem da localização antes de abrir, sobretudo onde vários envios compartilham uma coordenada aproximada.

<figure class="help-screenshot"><a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp" alt="Fluxo de abertura de marcador: distinguir miniaturas de fotos, ícones genéricos de arquivos e pastas, marcadores aproximados e agrupamentos numerados." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Compare a miniatura ou ícone ao tipo de item. Confira o visualizador ou pasta aberta, sem depender só da coordenada. <a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Mapa** no espaço de trabalho correto e aplique filtros de pasta ou data necessários.
2. Na web ou no computador, identifique o marcador. Imagens raster compatíveis podem ter miniatura. Outros arquivos usam ícone de arquivo, e pastas, ícone de pasta. Marcadores aproximados têm tratamento visual próprio.
3. Se houver número, selecione para expandir o agrupamento antes de escolher um item individual. Um agrupamento que não se expande na web ou no computador abre o primeiro arquivo da amostra. Ele pode não ser a capa visível.
4. Escolha um marcador individual. A web e o computador abrem o arquivo no visualizador ou vão a **Arquivos** com a pasta selecionada.
5. No celular, escolha o marcador simples. O app abre a tela de arquivo ou de pasta conforme o item.
6. Confira nome, pasta e prévia após navegar. Feche o visualizador ou volte a **Mapa** se não for o item desejado.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência do dosya no celular: seguir um marcador simples até a rota correspondente de arquivo ou pasta no iPhone ou Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O mapa no celular envia ID e tipo do marcador ao app, que escolhe a rota de arquivo ou pasta. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um marcador individual de arquivo abre o arquivo exato representado. Um marcador de pasta abre a pasta correspondente. Abrir um marcador não move, edita, baixa nem compartilha o item armazenado.

Só os itens retornados conforme sua participação atual no espaço de trabalho viram marcadores. Arquivos excluídos, ocultos e com bloqueio completo são omitidos. Um membro restrito a uma pasta só vê coordenadas na subárvore atribuída.

## Solução de problemas

- **A miniatura e o arquivo aberto diferem.** Você provavelmente escolheu um agrupamento sem expansão, em vez de um marcador individual. A web e o computador usam um de até seis itens da amostra como capa e abrem o primeiro arquivo da amostra.
- **Selecionar um agrupamento só de pastas não faz nada na web ou computador.** Amplie ou mude filtros até as pastas se separarem. Escolha então o ícone de pasta individual.
- **Um arquivo não tem marcador.** Confira EXIF GPS ou origem do envio, aguarde a verificação pendente e confirme que não está oculto, excluído nem bloqueado.
- **O local parece errado.** Um marcador aproximado descreve a rede de envio. Use-o como contexto geral e confira os detalhes após abrir.

## Guias relacionados

- [Explore arquivos no mapa](/files/file-map)
- [Visualize arquivos](/files/preview-files)
