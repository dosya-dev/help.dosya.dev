---
{
  "articleId": "hc-comments-preserve-context-before-version",
  "locale": "pt-br",
  "revision": 1,
  "title": "Preserve o contexto da revisão antes de substituir um arquivo",
  "summary": "Registre o contexto antes de enviar uma nova versão do arquivo, preserve marcadores de página ou reprodução e depois distinga comentários de versões anteriores.",
  "category": "files",
  "articleSlug": "comments-preserve-context-before-version",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/file-viewer.tsx e apps/api/src/lib/comments/anchor.ts em 2026-10-14. Envios de versões em produção não foram testados.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "preservar contexto antes de nova versão",
    "detalhes de colaboração por comentários em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "79d67a8af01c4ebdb65d3cfcd08a99655eb70e243c738af30f9dffd719ff3f91"
}
---
Comentários permanecem após enviar uma versão, mas um comentário com marcador continua descrevendo a versão que estava atual quando o marcador foi criado. Registre a decisão antes de substituir o conteúdo para leitores posteriores distinguirem os comentários antigos do novo arquivo.

<figure class="help-screenshot"><a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: resumir a revisão, anotar a versão de contexto, enviar conteúdo substituto e separar os comentários anteriores do arquivo atual." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra a passagem de uma conversa ligada à versão para um envio posterior. <a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**O que o marcador guarda.** Um comentário principal em PDF pode manter uma página a partir de 1. Em áudio ou vídeo, pode manter uma posição em milissegundos inteiros a partir de 0. O dosya também registra o número da versão atual junto do marcador. Respostas não têm marcadores próprios.

## Etapas

1. Abra a versão atual e escolha **Comentários**. Vá à página ou posição desejada antes de colocar o foco no campo do novo comentário. Em mídia, o foco no campo pausa a reprodução e registra a posição.
2. Resuma o que foi aprovado, o que continua em aberto e o que a substituição deve mudar. Mencione um revisor elegível se a passagem do trabalho para outra pessoa exigir atenção.
3. Envie e use o controle de página ou tempo para conferir o local. Mantenha menos de 5.000 caracteres e até 20 menções.
4. Envie a substituição pelo fluxo de versões do arquivo só após o contexto aparecer na conversa de comentários.
5. Reabra **Comentários** na nova versão. Se um comentário com marcador pertencer a uma revisão anterior, o dosya mostra `vN`. Selecioná-lo informa **Comment was left on vN**, sem sugerir que a posição antiga pertence aos bytes atuais.
6. Adicione um novo comentário na versão atual se o novo documento ou mídia exigir outro marcador. Editar a mensagem antiga não move seu marcador de versão original.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversa de Launch review.pdf junto de FILE DETAILS para preservar decisões antes de enviar uma versão substituta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra onde revisores deixam contexto duradouro enquanto conferem identidade e propriedades do arquivo. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**O que fica e o que muda.** Enviar uma versão não exclui a conversa existente. Texto, autor, horário e marcador de versão antigos permanecem. Página e posição de mídia podem deixar de descrever o mesmo conteúdo visual na substituição. Siga o marcador `vN` em vez de presumir equivalência.

**Se faltar contexto.** Confira se publicou no ID correto antes de enviar. Se o comentário da versão antiga foi excluído, ele não pode ser recuperado pelo histórico. Escreva uma nova mensagem que identifique explicitamente a versão anterior e a origem da informação recuperada.

## Resultado esperado

A substituição vira a versão atual enquanto a revisão anterior continua legível e visivelmente ligada ao contexto `vN` original. Novos comentários podem usar outro marcador na versão atual.

## Guias relacionados

- [Entenda os marcadores nas conversas de arquivos](/files/comments-and-replies)
- [Reabra a mesma conversa após criar uma versão](/files/comments-open-file-thread)
