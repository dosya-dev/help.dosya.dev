---
{
  "articleId": "hc-comments-delete-own-comment",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exclua seu comentário em um arquivo",
  "summary": "Exclua seu comentário, confira o controle exclusivo do autor e o efeito nas respostas. Verifique se o arquivo e as outras partes da conversa permanecem intactos.",
  "category": "files",
  "articleSlug": "comments-delete-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx e apps/api/src/pages/api/comments/[id].ts em 2026-10-14. Nenhuma exclusão em produção foi executada.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "excluir meu comentário no arquivo",
    "comentários e respostas em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "576d30a4423d122d36d6d78d96b4d71376e8f237379c1ab183c023655b1a6edd"
}
---
Você pode remover um comentário seu enquanto ele continua acessível no espaço de trabalho. A ação afeta o registro da conversa, não o arquivo em si.

<figure class="help-screenshot"><a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: Comments, controles do autor, Delete e verificação de que o arquivo permanece após remover o comentário." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa foca a verificação de autoria e os efeitos separados no comentário e no arquivo. <a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de excluir.** Entre na conta que escreveu a mensagem. A interface oculta **Excluir** nos comentários alheios. O acesso à conversa de comentários continua sujeito à participação atual, a `access_files`, ao limite de pasta e ao desbloqueio de pastas acima com bloqueio completo.

## Etapas

1. Abra a prévia e escolha **Comentários**, ou abra a página Comments separada pela ação **Comentários** no menu de Arquivos.
2. Encontre sua mensagem por autor, data e hora. Se tiver respostas, leia antes. Excluir a mensagem principal também as exclui em cascata.
3. Abra o menu e escolha **Excluir**. A versão web atual não pede confirmação.
4. Confira se a entrada sumiu. Reabra a prévia e verifique se o arquivo carrega e se as mensagens sem relação permanecem.
5. Atualize uma vez. Se o texto voltar, a requisição não terminou. Não exclua repetidamente entradas vizinhas.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Página Comments de Launch review.pdf com conversa datada, propriedades, View file e Download." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A imagem mostra a conversa ligada ao arquivo, onde o autor conectado distingue seu comentário das mensagens vizinhas. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Falha e recuperação.** O visualizador usa **Não foi possível excluir** se a requisição falhar. A página separada usa **Delete failed — Your comment could not be deleted.** Perder participação ou visibilidade pode fazer a operação falhar mesmo que você seja o autor original. Uma exclusão bem-sucedida não pode ser desfeita. Publicar o texto de novo cria outro comentário, com nova data e hora, sem restaurar respostas excluídas.

**Escopo administrativo.** A API permite que proprietários e administradores excluam comentários alheios, mas a web atual não mostra essa ação nessas mensagens. Este guia cobre o controle de autor visível aos usuários.

## Resultado esperado

Seu comentário não aparece após recarregar. Se era a mensagem principal, todas as respostas ligadas a ela também somem. O arquivo, as versões, os compartilhamentos e outras partes da conversa de comentários continuam disponíveis.

## Guias relacionados

- [Saiba quais comentários de arquivo podem ser removidos](/files/comments-and-replies)
- [Confira o próprio arquivo na prévia](/files/preview-files)
