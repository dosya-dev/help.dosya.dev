---
{
  "articleId": "hc-comments-reply-to-thread",
  "locale": "pt-br",
  "revision": 1,
  "title": "Responda a um comentário de arquivo",
  "summary": "Responda sob um comentário principal, use menções dentro dos limites atuais e retome com segurança se o acesso mudar ou a requisição de envio falhar.",
  "category": "files",
  "articleSlug": "comments-reply-to-thread",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código em 2026-10-14 com apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, api.ts, apps/mobile/app/comments.tsx, apps/mobile/src/comments/api.ts, apps/api/src/pages/api/comments/index.ts, apps/api/src/lib/comments/gate.ts e testes das rotas de comentários. Nenhum comentário em produção foi publicado. Reverificação restrita da confirmação de exclusão em 2026-10-22: apps/mobile/app/comments.tsx mostra ConfirmDialog com aviso de exclusão das respostas. apps/web/src/components/comments/comments-panel.tsx e apps/web/src/pages/comments.tsx excluem direto, sem confirmar. A data lastReviewed do artigo completo não mudou.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "responder a comentário no arquivo",
    "comentários e respostas em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab721659967687e79abd9257358f2f94fc0aabca33885553bfd167c006a910a5"
}
---
Uma resposta pertence à mesma conversa de comentários de sua mensagem de origem. O navegador aninha respostas sob um comentário principal. O celular mantém a conversa em formato plano com uma citação da origem.

Você precisa ser membro atual, ter acesso à página Arquivos e ao arquivo alvo. Limites de pasta, regras de itens ocultos e pastas acima com bloqueio completo ainda não desbloqueadas podem impedir o acesso à conversa.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp" alt="Fluxo de resposta: do controle Reply à faixa Replying to e ao resultado aninhado no navegador." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ligue o rascunho à mensagem de origem desejada, envie uma vez e confira o contexto aninhado ou citado. <a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra a prévia e selecione **Comentários**, ou abra **Comentários** no menu de ações do arquivo no celular.
- Confira nome do arquivo e autor da mensagem de origem antes de escrever.
- O texto tem limite de 5.000 caracteres. O contador aparece após 4.500. Enviar fica desativado com texto vazio ou longo demais.

## Etapas

1. No navegador, escolha **Responder** sob o comentário principal. As próprias respostas não mostram outro botão Reply ali.
2. No celular, pressione responder no balão desejado. Qualquer comentário visível pode ser a mensagem de origem.
3. Confira **Replying to NAME** no campo. Use **Cancelar** no navegador ou **Cancelar resposta** no celular se mostrar a pessoa errada.
4. Escreva a resposta. No navegador, digitar @ busca pessoas elegíveis após uma pausa de 150 ms. É possível mencionar até 20 outros usuários distintos.
5. No navegador, selecione **Enviar** ou pressione Enter. Shift+Enter insere nova linha. No celular, toque em **Comentar**.
6. Aguarde o sucesso antes de sair. O navegador adiciona o comentário retornado à conversa atual. O celular limpa o campo e recarrega só após o servidor aceitar.

Respostas não podem ter marcador de tempo ou página de PDF. O servidor remove espaços no início e no fim, confere se a mensagem de origem existe no mesmo arquivo e retorna “Parent comment not found” com 404 se foi excluída ou pertence a outro local. Destinatários de menção sem acesso são omitidos silenciosamente para não expor participação restrita.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Painel Comments de arquivo com uma resposta recuada sob o comentário principal escolhido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O recuo no navegador identifica a mensagem de origem. No celular, um trecho citado aparece dentro do balão de resposta. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A resposta aceita aparece uma vez, com o autor conectado e sua relação com a mensagem de origem. No navegador, fica sob o comentário principal. No celular, cita o autor e um trecho da origem.

Para reverter o envio, exclua sua resposta. Ao excluir a mensagem principal, cuidado: a confirmação no celular avisa que as respostas também serão excluídas. Os controles web não pedem confirmação. O servidor remove essa subárvore.

## Solução de problemas

**A conversa não carrega.** O navegador mostra “Não foi possível carregar os comentários”, e o celular, “Não foi possível carregar esta conversa.” Tente de novo após conferir espaço de trabalho, acesso a Arquivos, visibilidade e desbloqueio de pastas.

**Enviar continuou desativado.** Use texto com conteúdo. Após remover espaços no início e no fim, limite a resposta a 5.000 caracteres.

**O envio falhou.** Ambas as versões mantêm o texto digitado e a resposta continua ligada à origem escolhida. Leia o aviso, corrija o acesso ou a conexão e envie uma vez, sem duplicar o rascunho.

## Guias relacionados

- [Comente em um arquivo](/files/comments-and-replies)
- [Visualize arquivos](/files/preview-files)
