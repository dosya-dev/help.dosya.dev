---
{
  "articleId": "hc-media-compare-preview-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Comparar metadados da prévia com os detalhes do arquivo",
  "summary": "Compare a prévia com Detalhes pelo nome, tamanho, tipo e versão do arquivo. Trate dimensões ou duração decodificadas como dados exclusivos do visualizador.",
  "category": "files",
  "articleSlug": "media-compare-preview-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/stages/VideoStage.tsx e apps/web/src/components/file-detail-panel.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "comparar prévia e detalhes de mídia",
    "detalhes da inspeção de metadados de mídia",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "da0945897711937d5402d855537db6d0bea402ada425988332ff45080909ec95"
}
---
Metadados da prévia e **Detalhes** respondem a perguntas diferentes. Compare primeiro os campos de identidade comuns aos dois. Depois, trate dimensões e duração como valores decodificados pelo visualizador ativo.

<figure class="help-screenshot"><a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp"><img src="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro de quatro passos: Files, comparação de metadados da prévia, verificação em File details e atualização." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os cartões mostram a abertura de um arquivo de mídia, comparação de nome, identificador, tamanho, tipo e data e hora, conferência das duas visualizações e reabertura do resultado. <a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O que cada área sabe**

O registro do arquivo fornece nome, tamanho em bytes, tipo, datas e horas e dados de versão. A área de imagem no celular pode acrescentar dimensões naturais após a decodificação. A área de vídeo pode acrescentar duração após carregar o estado de reprodução. Esses valores específicos de mídia não são campos gerais retornados pela API de arquivos, e o painel Detalhes do navegador não garante a exibição desses valores.

## Passos

1. Em **Arquivos**, selecione o item exato e anote o nome, a pasta e a versão atual antes de abri-lo.
2. Abra a prévia. Compare o nome, o tipo legível, o tamanho e a data de criação com a entrada da lista. Aguarde a área de mídia carregar antes de avaliar a ausência de dimensões ou duração.
3. Abra **Detalhes** no cliente disponível. Compare a identidade do arquivo, o tamanho no armazenamento, as datas e horas e os dados de versão com o item da prévia.
4. Trate as dimensões da imagem ou a duração do vídeo como resultados do decodificador. Esses dados podem não aparecer por limitações do formato, da rede ou do decodificador da plataforma. Essa ausência, sozinha, não comprova que o registro do arquivo está corrompido.
5. Se os campos em comum divergirem, atualize a lista e reabra a versão atual. Uma visualização desatualizada após renomear, substituir ou mudar a versão pode mostrar metadados antigos.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png aberto na prévia do navegador, com painel Details à direita." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra a prévia real do navegador e o leiaute de Details usados para comparar identidade do arquivo e metadados de armazenamento. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Resolver divergências comuns**

O tamanho é a contagem de bytes armazenados, e não as dimensões da imagem ou a duração do vídeo. Datas de criação e modificação também respondem a perguntas diferentes. Em imagens HEIC, o visualizador do celular pode decodificar uma versão derivada gerada. Não use as dimensões exibidas como prova da grade de pixels do original.

Ver a prévia não regrava o arquivo. Se a versão errada estiver aberta, volte ao registro e escolha a versão desejada de propósito, em vez de enviar uma duplicata só para forçar uma atualização.

## Resultado esperado

A prévia e os detalhes identificam o mesmo arquivo e a mesma versão atual pelos campos em comum. Dimensões ou duração só aparecem quando o visualizador correspondente as decodifica.

## Guias relacionados

- [Ver prévias de arquivos](/files/preview-files)
- [Ver detalhes do arquivo](/files/file-details)
