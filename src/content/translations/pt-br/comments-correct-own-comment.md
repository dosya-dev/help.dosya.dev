---
{
  "articleId": "hc-comments-correct-own-comment",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija seu comentário em um arquivo",
  "summary": "Edite seu comentário, preserve o marcador original do arquivo, atualize menções com segurança e confira o texto corrigido sem duplicar a conversa de comentários.",
  "category": "files",
  "articleSlug": "comments-correct-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/comments/comments-panel.tsx, apps/api/src/pages/api/comments/[id].ts e apps/api/src/lib/notifications/comments.ts em 2026-10-14. O comportamento em produção não foi testado.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "corrigir meu comentário no arquivo",
    "detalhes de colaboração por comentários em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "cda1066da731cf6d4039d3a640236ab2e57c060c79e0d94668e9dd98b853c2fc"
}
---
Edite uma mensagem existente quando o sentido precisar de pequena correção. Editar mantém sua posição e preserva o marcador de página, reprodução e versão do arquivo registrado na publicação original.

<figure class="help-screenshot"><a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp" alt="Mapa de correção em quatro etapas: abrir a conversa de comentários do arquivo, editar um pequeno erro, salvar e reler após atualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa identifica controles e verificações para corrigir um comentário sem criar uma mensagem substituta. <a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Quem pode editar.** A interface web atual mostra **Editar** só nos comentários que você escreveu. É preciso continuar membro com acesso ao arquivo. A API recusa uma mensagem de outro autor com `You can only edit your own comments`.

## Etapas

1. Abra o arquivo afetado, selecione **Comentários** e encontre sua mensagem por texto, autor e horário. Na página Comments separada, mensagens editadas têm `edited`.
2. Abra o menu do comentário e escolha **Editar**. O campo muda para **Salvar** e oferece **Cancelar**.
3. Corrija só o trecho necessário. O texto salvo não pode ficar vazio após remover espaços no início e no fim nem passar de 5.000 caracteres.
4. Confira as `@mentions`. Até 20 membros elegíveis podem permanecer. Para ser aceita como menção, a pessoa precisa continuar tendo acesso ao arquivo.
5. Escolha **Salvar**. Confira se a própria mensagem mudou e não surgiu outro comentário principal.
6. Reabra o marcador de página ou mídia. Editar não pode mover o marcador original para outra página de PDF, tempo de reprodução ou versão. Publique novo comentário se o contexto mudou.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversa de Launch review.pdf com mensagens cronológicas e painel de detalhes para identificar o comentário em edição." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra a conversa ligada ao arquivo, onde o autor identifica a mensagem correta antes de editar. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Comportamento dos avisos.** Corrigir só o texto não repete os avisos normais ao proprietário e participantes da conversa. As pessoas incluídas em novas menções elegíveis recebem avisos, o que ajuda quando você inclui um novo revisor na correção.

**Se não conseguir salvar.** `Comment body is required` indica edição vazia. `Comment too long (max 5000 characters)` exige encurtar o texto. `Too many mentions (max 20)` exige reduzir destinatários. Se o acesso ou a participação mudaram, reabra o espaço de trabalho correto e confira a visibilidade do arquivo antes de tentar de novo. Escolha **Cancelar** se não confirmar a mudança desejada. O comentário armazenado fica como estava.

## Resultado esperado

Sua mensagem existente mostra o texto corrigido e mantém a posição original na conversa e o marcador de contexto. Só novas menções válidas podem gerar novos avisos de menção.

## Guias relacionados

- [Entenda autoria e respostas em comentários de arquivos](/files/comments-and-replies)
- [Encontre a conversa exata antes de editar](/files/comments-open-file-thread)
