---
{
  "articleId": "hc-carplay-now-playing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use os controles Now Playing no carro",
  "summary": "Controle o áudio ativo do dosya pelo CarPlay, entenda fila e metadados e retome com segurança se a transmissão ou o acesso à sessão falhar.",
  "category": "files",
  "articleSlug": "carplay-now-playing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/player/controller.ts, apps/mobile/src/player/service.ts e apps/mobile/src/player/metadata/triggers.ts em 2026-10-14. Os controles do veículo em produção não foram testados.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "controles Now Playing no CarPlay",
    "áudio no carro",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4b55be5eeedddc8ce883c4872fbb54ce583b415c08b594ae050f34cffd077c47"
}
---
CarPlay usa a tela compartilhada Now Playing da Apple numa sessão ativa de áudio do dosya. O dosya fornece fila e metadados. O veículo determina a disposição.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" alt="Now Playing no CarPlay com URLs de áudio ativas, controles de reprodução, metadados e uma nova tentativa antes de pular." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Siga uma faixa da nuvem até a fila nativa e use os comandos do veículo enquanto o dosya resolve URLs e metadados. <a class="workflow-map-full" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Comportamento da reprodução

Só funciona no iOS e exige autorização CarPlay da Apple para áudio. A tela abre em Playing ou Buffering. O dosya desativa os botões Up Next e de álbum/artista.

O serviço permite tocar, pausar, ir à próxima faixa, voltar à anterior e mudar a posição. O comando remoto Next volta ao início no fim de uma fila com itens. A faixa atual e a próxima recebem URLs ativas. As demais são resolvidas quando necessário. Filas de pasta só têm áudio desbloqueado e até 500 itens.

Título, artista, capa, progresso e estado usam a central de mídia nativa. Como alternativas, são usados o nome sem a última extensão e o nome da pasta ou da origem. Metadados ID3 ou MP4 em cache podem substituir título, artista e capa.

## Etapas

1. Estacione, conecte o iPhone e abra **dosya**.
2. Escolha um áudio desbloqueado e aguarde o carregamento do buffer.
3. Abra Now Playing e confira o título.
4. Teste Pause, Play e a posição, se disponíveis.
5. Numa fila com várias faixas, use Next e confira áudio e metadados.
6. Guarde o iPhone antes de dirigir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia no iPhone para examinar a origem quando CarPlay mostra metadados inesperados do áudio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira a origem no iPhone se CarPlay mostrar o nome do arquivo como alternativa ou não avançar à faixa esperada. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O carro e o iPhone controlam a mesma sessão nativa. Os controles de reprodução afetam a mesma fila sem modificar arquivos na nuvem.

Se falhar, o dosya resolve uma URL nova e tenta uma vez na posição anterior. Se falhar de novo, o iPhone mostra **Não foi possível tocar “title”. Pulando.** e avança quando possível. Áudio em cache pode continuar numa queda de conexão. Itens sem cache precisam de acesso.

## Solução de problemas

- **Now Playing nunca abre.** Inicie o áudio antes.
- **Up Next não aparece.** O dosya o desativa explicitamente.
- **Só aparece o nome do arquivo.** Aguarde o cache e a extração de metadados.
- **O dosya não aparece no carro.** Confirme que a compilação iOS é autorizada e que o CarPlay é compatível. Android Auto não está implementado aqui.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
