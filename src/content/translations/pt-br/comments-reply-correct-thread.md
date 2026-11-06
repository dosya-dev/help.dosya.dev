---
{
  "articleId": "hc-comments-reply-correct-thread",
  "locale": "pt-br",
  "revision": 1,
  "title": "Responda ao comentário correto do arquivo",
  "summary": "Responda à mensagem de origem certa, confirme arquivo e contexto da conversa de comentários e entenda marcadores de resposta, permissões e avisos.",
  "category": "files",
  "articleSlug": "comments-reply-correct-thread",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx, apps/api/src/pages/api/comments/index.ts e apps/api/src/lib/notifications/comments.ts em 2026-10-14. Nenhum aviso em produção foi enviado.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "responder ao comentário correto",
    "detalhes de colaboração por comentários em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae171c57e64b72bfec08c052ea5320c83791b79d16e79d0761fda6eb4aca28a9"
}
---
A resposta deve ficar sob a mensagem à qual responde. Confira a origem e o arquivo antes de digitar, sobretudo se vários arquivos tiverem conversas de revisão parecidas.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: abrir a conversa de comentários desejada, escolher Reply, escrever uma resposta focada e conferir a posição sob a mensagem correta." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra como escolher a mensagem de origem e conferir a posição da resposta no arquivo. <a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de responder.** É preciso ser membro atual, ter `access_files`, ter acesso ao arquivo alvo e estar dentro do limite de pasta. A origem precisa pertencer ao mesmo arquivo. A API recusa origem incorreta ou ausente com `Parent comment not found`.

## Etapas

1. Abra o arquivo e selecione **Comentários**. Identifique a origem por autor, data e hora, texto e contexto `vN`, de página de PDF ou tempo de mídia, se houver.
2. Escolha **Responder** nessa mensagem. Na prévia, confira **Respondendo a {name}** acima do campo inferior. Na página Comments separada, confira se a barra **Replying to** sobre o único campo inferior mostra o nome e cita a origem desejada.
3. Escreva uma resposta focada. Após remover espaços no início e no fim, ela precisa conter texto e ter até 5.000 caracteres. Pode mencionar até 20 pessoas elegíveis.
4. Escolha **Enviar** ou pressione Enter. Use Shift+Enter para nova linha.
5. Confira se a prévia aninha a mensagem sob a origem desejada ou se a página separada mostra a citação correta na nova mensagem. Atualize e confira a relação de novo.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversa cronológica de Launch review.pdf com detalhes do arquivo para escolher a mensagem de origem da resposta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A referência mostra como autor, horário, mensagens próximas e painel do arquivo identificam o local correto da resposta. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Marcadores de resposta.** Respostas recebem contexto da conversa pela mensagem de origem. Não podem ter marcador separado de página, reprodução ou versão. A API retorna `Replies cannot carry an anchor` se o cliente tentar anexar um. Para falar de outra página, tempo ou versão, crie um novo comentário principal nesse local.

**Quem recebe avisos.** Cada pessoa mencionada e elegível recebe um aviso. O proprietário pode recebê-lo se outra pessoa responder. Participantes existentes podem ser avisados, salvo se já incluídos como proprietário ou pessoa mencionada. Quem perdeu a visibilidade não é exposto pelo seletor de menções.

**Se a resposta ficar no lugar errado.** Exclua sua resposta e publique sob a origem correta. A exclusão é imediata e não pode ser desfeita. Se houver respostas ligadas à sua, excluí-la remove também essa parte da conversa. `Comment body is required`, `Comment too long (max 5000 characters)` e `Too many mentions (max 20)` descrevem a correção diretamente.

## Resultado esperado

A nova mensagem aparece uma vez ligada à origem escolhida: aninhada na prévia ou com a citação da origem na página separada. Não tem marcador de conteúdo próprio, e só destinatários elegíveis podem receber os avisos de comentário.

## Guias relacionados

- [Compare comentários principais e respostas](/files/comments-and-replies)
- [Confira a conversa do arquivo antes de responder](/files/comments-open-file-thread)
