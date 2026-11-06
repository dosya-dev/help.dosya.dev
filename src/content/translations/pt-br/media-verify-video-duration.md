---
{
  "articleId": "hc-media-verify-video-duration",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira a duração do vídeo e os detalhes do arquivo",
  "summary": "Confira a duração após o carregamento do reprodutor no celular, compare com a linha do tempo e diferencie os metadados do decodificador dos detalhes armazenados do arquivo.",
  "category": "files",
  "articleSlug": "media-verify-video-duration",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/viewerModel.ts e apps/mobile/src/files/download.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "conferir duração de vídeo",
    "inspeção de metadados de mídia",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "746921cfdecbab37258c5914ce9eda6002e15f6aa0068fdee8f82233006c737a"
}
---
No visualizador do dosya para celular, a duração vem do reprodutor ativo após o carregamento do estado da mídia. Ela não é um campo de duração armazenado no registro geral do arquivo.

<figure class="help-screenshot"><a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp"><img src="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro em quatro etapas: arquivo de vídeo, controles, comparação de duração, confirmação da reprodução e atualização." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os cartões mostram como abrir um vídeo, comparar duração, tamanho do arquivo e formato, reproduzir um trecho controlado e reabrir o resultado. <a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de comparar valores**

Confira o nome exato, o tamanho e a versão atual. Datas e horas de criação ou modificação não são durações de reprodução. O visualizador no celular obtém uma URL de mídia assinada e recebe a duração do reprodutor nativo ou da alternativa VLC quando a plataforma consegue decodificar o conteúdo.

## Passo a passo

1. Abra o vídeo em **Arquivos** no app do dosya para celular. Aguarde o primeiro quadro e os controles de reprodução, em vez de usar como referência o estado inicial de carregamento.
2. Leia a duração adicionada à linha de metadados do visualizador quando o valor se tornar positivo. Compare com o fim da linha do tempo.
3. Vá a um ponto próximo do fim e reproduza um trecho curto. Isso confirma que a duração informada e a reprodução pela linha do tempo correspondem à mesma versão atual.
4. Volte aos detalhes do arquivo e compare o nome, o tamanho armazenado em bytes, o tipo e a versão. Não espere que o painel geral de detalhes mostre a duração obtida pelo decodificador.
5. Se a plataforma não conseguir decodificar o arquivo, use a ação de salvar permitida e confira a cópia local em um reprodutor compatível. Salvar cria uma cópia separada no dispositivo e mantém o arquivo na nuvem intacto.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia de imagem no navegador com Campaign overview.png e o painel Details aberto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Esta captura de tela mostra a prévia geral e o painel Details. A duração do vídeo vem do player no celular após o início da decodificação. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Se a duração nunca aparecer**

Conexão lenta, autorização de mídia expirada, codec incompatível ou falha de decodificação podem impedir a conclusão do carregamento. O visualizador no celular espera 15 segundos por um primeiro quadro antes de mostrar **Ainda carregando**. Tente de novo em uma conexão estável e confira o acesso à versão atual desbloqueada.

Uma extensão reconhecida não garante que o dispositivo seja compatível com o codec. A prévia no navegador mostrada aqui exibe metadados comuns do arquivo. Para esta tarefa, a duração deve vir da reprodução no celular.

## Resultado esperado

O reprodutor informa uma duração finita, coerente com a linha do tempo do vídeo atual. A verificação não altera o arquivo na nuvem nem cria uma versão.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Veja os detalhes do arquivo](/files/file-details)
