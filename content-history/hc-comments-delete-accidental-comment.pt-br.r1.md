---
{
  "articleId": "hc-comments-delete-accidental-comment",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exclua um comentário enviado por engano",
  "summary": "Remova um comentário após conferir arquivo, autor e respostas. Entenda a exclusão em cascata imediata e a ausência de recuperação de comentários.",
  "category": "files",
  "articleSlug": "comments-delete-accidental-comment",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/comments/comments-panel.tsx e apps/api/src/pages/api/comments/[id].ts em 2026-10-14. O fluxo de exclusão não foi testado novamente em produção.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "excluir comentário acidental",
    "detalhes de colaboração por comentários em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9e5aa6f898107a95b3cc9ef63424c63763453a58b87412703b20a6a4276ea3cc"
}
---
Exclua um envio acidental só após conferir arquivo e mensagem. O controle web atual exclui de imediato. Não há diálogo de confirmação nem lixeira de comentários.

**Entenda o efeito antes.** Excluir um comentário principal também exclui todas as respostas sob ele. Isso não pode ser desfeito pela interface nem pela API do dosya. Arquivo, versões e comentários sem relação permanecem.

## Etapas

1. Abra o arquivo citado na mensagem acidental e selecione **Comentários**. Confira texto, sua identidade de autor, data e hora e marcador de página ou reprodução, se houver.
2. Confira se há respostas sob a mensagem. Copie o contexto necessário à equipe para um novo comentário antes de remover, pois excluir a origem remove toda a sequência de respostas.
3. Abra o menu do comentário e escolha **Excluir** uma vez. Não espere outra confirmação.
4. Aguarde a entrada sumir. Atualize e confira se ela continua ausente enquanto a conversa ao redor e o arquivo permanecem.
5. Se o clique parecer falhar, atualize antes de tentar de novo. Uma exclusão demorada seguida de outro clique pode dificultar identificar qual mensagem foi escolhida.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversa de comentários de Launch review.pdf com data e hora das mensagens e detalhes do arquivo para conferir um envio acidental antes de excluir." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A referência mostra nome do arquivo, conversa cronológica e contexto de autoria para distinguir o comentário acidental. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Permissões.** A versão web mostra a ação de excluir nas suas mensagens. A API também permite que o proprietário ou um administrador remova comentários alheios, mas o menu atual não mostra essa ação administrativa. Um autor que já não é membro não pode excluir a mensagem antiga por este fluxo.

**Se não conseguir remover.** A página separada mostra **Delete failed — Your comment could not be deleted.** O visualizador pode mostrar **Não foi possível excluir**. Confira espaço de trabalho ativo, visibilidade e autoria. Não é possível restaurar após uma exclusão bem-sucedida. Reconstruir exige publicar de novo, com novo horário e registro de identidade.

## Resultado esperado

Só o comentário escolhido some, salvo se for uma mensagem principal com respostas. Nesse caso, toda essa parte da conversa desaparece. Bytes do arquivo, versões e outras partes da conversa não mudam.

## Guias relacionados

- [Confira as respostas antes de remover um comentário](/files/comments-and-replies)
- [Localize a conversa ligada ao arquivo para limpá-la](/files/comments-open-file-thread)
