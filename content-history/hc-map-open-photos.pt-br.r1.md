---
{
  "articleId": "hc-map-open-photos",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra fotos no mapa do dosya",
  "summary": "Abra o mapa na web, no computador ou no celular. Distinga marcadores EXIF exatos de origens do envio aproximadas e resolva localizações ausentes.",
  "category": "files",
  "articleSlug": "map-open-photos",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx e apps/mobile/app/map.tsx. Nenhum espaço de trabalho em produção foi aberto nesta verificação.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "abrir fotos no mapa",
    "fluxos do mapa de fotos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6f705b8019f0dabe10c2e13865853e12be61302ddbcee0feb9a0018680012a2b"
}
---
O mapa do dosya pode mostrar uma foto nas coordenadas GPS dos metadados EXIF. Se o espaço de trabalho registrar origens do envio, também pode mostrar a localização aproximada de um arquivo enviado sem EXIF GPS.

<figure class="help-screenshot"><a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-photos-help-workflow-2026-10-14.webp" alt="Fluxo de abertura do mapa com marcadores EXIF de fotos, origens do envio aproximadas, estado da verificação e opções de recuperação." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abra Map, identifique se a posição veio de EXIF ou da rede de envio e aguarde verificações de localização pendentes antes de diagnosticar uma foto ausente. <a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Selecione o espaço de trabalho correto e abra **Mapa**. Você precisa ser membro e ter uma função que permita acessar a página de arquivos.
2. Na web ou no computador, aguarde as contagens ao lado do mapa estabilizarem. `located` indica EXIF GPS, `approximate` indica a origem do envio, e `scanning…` conta arquivos à espera de extração de localização.
3. Mantenha **Mostrar locais aproximados** ativado para incluir origens do envio ou desative para ver só posições de EXIF.
4. Busque a miniatura da foto. Se vários itens estiverem próximos, selecione o agrupamento numerado ou amplie até a foto virar um marcador individual.
5. Selecione o marcador da foto. A web e o computador abrem o visualizador. O celular abre a rota de arquivo desse item.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya no celular para abrir Map e selecionar um marcador simples de arquivo no iPhone ou Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>No celular, Map usa marcadores simples e abre o arquivo escolhido em sua própria rota, em vez de mostrar uma miniatura de foto no mapa. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O marcador na coordenada armazenada abre o arquivo escolhido. Uma miniatura identifica imagens raster compatíveis na web e no computador. O celular só envia ID, coordenada e tipo de marcador à visualização do mapa. Considera a requisição atualizada por cinco minutos, então uma posição recém-extraída pode exigir uma atualização após esse intervalo.

A posição no mapa serve para navegar, não prova onde um evento aconteceu. Coordenadas EXIF podem ser editadas antes do envio. Um marcador aproximado pode refletir proxy ou gateway de rede.

## Solução de problemas

- **Uma foto nova não aparece.** Se `scanning…` não for zero, aguarde a verificação de localização terminar e recarregue **Mapa**. A extração ocorre após o envio, não ao clicar no mapa.
- **Só há marcadores aproximados.** Na web ou no computador, confira se **Mostrar locais aproximados** está ativado. Configurações do espaço de trabalho podem desativar a criação e a exibição de origens do envio.
- **O mapa no celular está vazio.** A mensagem exata é `No geotagged photos yet`. Confira se o espaço ativo contém um arquivo legível com localização. Arquivos ocultos, excluídos e bloqueados não viram marcadores.
- **O celular não busca marcadores.** Se aparecer `Couldn't load your map.`, restaure a conexão e pressione **Repetir**.

## Guias relacionados

- [Explore arquivos no mapa](/files/file-map)
- [Visualize arquivos](/files/preview-files)
