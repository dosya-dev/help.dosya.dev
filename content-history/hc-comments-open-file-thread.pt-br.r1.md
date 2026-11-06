---
{
  "articleId": "hc-comments-open-file-thread",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a conversa de comentários de um arquivo",
  "summary": "Abra a conversa do arquivo desejado pela prévia ou por Arquivos. Confira espaço de trabalho e nome do arquivo e resolva falhas de carregamento ou acesso.",
  "category": "files",
  "articleSlug": "comments-open-file-thread",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/pages/comments.tsx e apps/api/src/pages/api/comments/index.ts em 2026-10-14. O roteamento em produção não foi acionado.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "abrir conversa de comentários do arquivo",
    "comentários e respostas em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "90e6956a0506d1d6b56760b2b35f8695fd8d2706811595b410949d7f7479d153"
}
---
O dosya mostra a mesma conversa do arquivo nos detalhes da prévia e numa página Comments separada. Confira nome e espaço de trabalho para não responder na conversa de comentários de um item com nome parecido.

<figure class="help-screenshot"><a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: abrir a prévia, escolher Comments, confirmar o arquivo selecionado e conferir a conversa de comentários após atualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra como chegar à conversa e conferir se ela pertence ao arquivo desejado. <a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Regras de acesso.** Você precisa ser membro do espaço de trabalho com `access_files`. Limites de pasta e visibilidade de itens ocultos se aplicam. Se uma pasta acima estiver com bloqueio completo e ainda não tiver sido desbloqueada, ela impede o acesso. Um bloqueio no próprio arquivo não oculta seus comentários por si só.

## Etapas

1. Em **Arquivos**, identifique o item pelo nome e pasta pai. Abra a prévia e escolha a aba **Comentários** nos detalhes. Ela também mostra a contagem atual de mensagens.
2. Ou abra o menu de contexto do arquivo e escolha **Comentários**. O dosya abre `/comments` com ID do arquivo, ID do espaço de trabalho e nome de exibição nos parâmetros de consulta.
3. Na página separada, confira o título e os valores de **Detalhes** à direita antes de ler ou responder. As mensagens estão em ordem cronológica, agrupadas sob **Hoje**, **Ontem** ou uma data.
4. Se recebeu uma URL direta de comentário, mude para o espaço de trabalho do link antes de presumir que a conversa está vazia.
5. Atualize e confira se a mesma conversa reaparece para o mesmo ID de arquivo. Só o nome não é um identificador único, pois pastas diferentes podem conter arquivos com o mesmo nome.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Página Comments separada de Launch review.pdf, com mensagens datadas e painel FILE DETAILS à direita." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra nome do arquivo, conversa cronológica, View file, Download e propriedades que identificam a qual arquivo a conversa pertence. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Se a conversa não carregar.** Volte a Arquivos e confirme que o item está visível. A falta de participação no espaço de trabalho ou de `access_files`, um limite de pasta, um arquivo oculto ou o bloqueio completo da pasta pai podem impedir o acesso. Se autorizado, desbloqueie a pasta acima pelo fluxo normal. Se o arquivo foi movido, abri-lo na nova pasta traz a mesma conversa, pois os comentários seguem o ID.

**Diferenças no campo de texto.** O visualizador mostra **Escreva um comentário… Use @ para mencionar** e a página separada, **Escreva uma mensagem…**. Ambos anexam o texto ao arquivo escolhido. Uma conversa vazia não prova que o arquivo com nome parecido é o correto. Confira os detalhes primeiro.

## Resultado esperado

A página ou o painel de detalhes mostra as mensagens do arquivo desejado, das mais antigas às mais novas, com espaço de trabalho e metadados corretos. Atualizar mantém essa associação.

## Guias relacionados

- [Use os controles da conversa de um arquivo](/files/comments-and-replies)
- [Confira o arquivo selecionado antes de comentar](/files/preview-files)
