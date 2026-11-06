---
{
  "articleId": "hc-live-photos",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trabalhar com Live Photos e mídia pareada",
  "summary": "Identifique pares de Live Photo no dosya, reproduza o movimento com segurança, mova ou copie ambos os arquivos e evite separar foto e vídeo ao excluir ou baixar.",
  "category": "files",
  "articleSlug": "live-photos",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/api/src/lib/repo/repo-d1/live-pairs.ts, apps/web/src/components/live-photo-stage.tsx, apps/web/src/lib/live-photos.ts e apps/web/src/pages/files.tsx. Nenhuma mídia em produção foi movida ou excluída e nenhuma ação em produção foi feita.",
  "related": [
    "hc-preview-files",
    "hc-download-files",
    "hc-move-rename"
  ],
  "keywords": [
    "fotos Live Photo",
    "mídia pareada",
    "vídeo HEIC",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0d1f9d0a8ef7e0bb96ceea34af02c26f2674dd09e6986f2fa5d45e52779c8f0"
}
---
O dosya identifica um par de Live Photo quando uma foto HEIC, HEIF, JPG ou JPEG e um MOV ou MP4 têm o mesmo nome sem extensão, sem diferenciar maiúsculas de minúsculas, na mesma pasta. O arquivo de movimento deve ter no máximo 40 MiB. O pareamento é recalculado com base na lista atual, sem armazenamento permanente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/live-photos-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de Live Photo com pareamento pelo nome sem extensão, movimento, mover o par, downloads separados e caixa para excluir o vídeo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o nome e tamanho do vídeo pareado antes de mover, baixar ou excluir qualquer componente. <a class="workflow-map-full" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Mantenha os dois arquivos na mesma pasta, com o mesmo nome sem extensão, como IMG_0042.HEIC e IMG_0042.MOV. Renomear ou mover só um rompe o par identificado na próxima listagem.
- Se vários vídeos aptos tiverem o mesmo nome sem extensão, a consulta escolhe o menor ID de arquivo. Um vídeo acima de 41.943.040 bytes continua como vídeo normal e não é vinculado ao movimento.
- O par ocupa armazenamento como dois arquivos independentes. Baixar a foto não baixa automaticamente seu componente de movimento.

## Passos

1. Encontre a foto com o selo **Live Photo**. A grade e a faixa de miniaturas do visualizador reúnem o par em uma só posição. A lista mantém a linha do vídeo logo abaixo da foto, com o rótulo **Vídeo da Live Photo**.
2. Abra a foto. Na web, passe o ponteiro sobre ela para reproduzir o movimento sem som uma vez ou selecione **Reproduzir Live Photo**. Ao tirar o ponteiro da área, a reprodução pausa e volta ao início. Com redução de movimento ativada, só o botão inicia a reprodução.
3. No celular, mantenha a foto pressionada por 400 ms para reproduzir enquanto mantiver o toque ou toque em **LIVE** para reproduzir uma vez. O vídeo fica sem som e não se repete.
4. Abra **Detalhes** e encontre **Vídeo da Live Photo**. Confirme o nome e o tamanho. Use **Baixar** nessa linha e a opção normal **Baixar** da foto para ter o par local completo.
5. Mover ou copiar a foto pede ao dosya para mover ou copiar o vídeo separadamente. Confira as duas linhas no destino: a segunda requisição pode falhar após o sucesso da foto.
6. Na exclusão comum, mantenha a opção **Excluir também _nome do vídeo_** marcada para enviar ambos os itens à lixeira. Desmarque só se quiser deixar o arquivo de vídeo de propósito.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador de imagens do dosya como área da foto estática sob uma sobreposição de movimento de Live Photo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A foto continua visível quando o movimento termina ou o vídeo pareado não carrega. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Erros e ações irreversíveis

Se o movimento não carregar, **Reproduzir Live Photo** fica desativado com **Vídeo indisponível**, e a foto continua utilizável. Copiar pode informar **Copiado** com **A foto foi copiada, mas não foi possível copiar o vídeo.** Excluir pode informar **Excluído** com **A foto foi excluída, mas não foi possível excluir o vídeo.** Inspecione as duas pastas após qualquer resultado parcial.

A exclusão permanente nunca inclui automaticamente o vídeo de um pareamento anterior: a lista da lixeira não expõe os campos de pareamento. Exclua permanentemente cada componente desejado de forma explícita. Não é possível desfazer essa ação. A exclusão comum mantém cada arquivo na lixeira, ocupando armazenamento até a eliminação definitiva.

## Resultado esperado

A foto é identificada como Live Photo, o movimento vem do arquivo pareado e ambos os componentes chegam à pasta ou à lixeira desejada quando solicitado. Downloads separados continuam como arquivos locais separados.

## Guias relacionados

- [Ver prévias de arquivos](/files/preview-files)
- [Baixar arquivos](/uploading/download-files)
- [Mover arquivos](/files/move-and-rename)
