---
{
  "articleId": "hc-file-comments",
  "locale": "pt-br",
  "revision": 2,
  "title": "Comente em um arquivo e gerencie respostas",
  "summary": "Abra a conversa de um arquivo, publique comentários, responda e entenda quem pode ler, editar ou excluir cada mensagem.",
  "category": "files",
  "articleSlug": "comments-and-replies",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificados a página atual de conversa em inglês, o código web/API e os testes específicos de comentários em 2026-10-12. As teclas de envio, os controles de resposta e as permissões de comentários foram conferidos de novo em 2026-11-10 com base em apps/web/src/pages/comments.tsx, apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx e apps/api/src/pages/api/comments/[id].ts. As capturas usam espaço de trabalho local isolado de proprietário, dados de teste controlados da API atual e pessoas e comentários fictícios. A revisão confirmou ordem cronológica, respostas, limite de 5.000 caracteres, edição só pelo autor, exclusão por autor/admin/proprietário pela API, marcadores de edição, visibilidade do alvo, bloqueios de pasta para ler e publicar e texto simples. Notificações em produção e comportamento temporal com vários usuários não foram testados.",
  "related": [
    "hc-lock-hide",
    "hc-version-history",
    "hc-organize-files",
    "hc-contact-support"
  ],
  "keywords": [
    "comentários em arquivos",
    "responder a comentário",
    "editar comentário",
    "excluir comentário",
    "opinião sobre arquivo",
    "conversa de comentários",
    "quem pode ver comentários"
  ],
  "sourceRevision": 2,
  "sourceHash": "ee110f95f26661984d264fd392665998cfb3c236117940d6edd339220ae3f012"
}
---
Escolha a ação **Comentários** de um arquivo para iniciar uma conversa sobre ele no espaço de trabalho. Comentários aparecem em ordem cronológica, respostas citam a mensagem de origem e suas mensagens têm controles para editar e excluir.

Comentários de arquivos ficam visíveis aos membros do espaço de trabalho com acesso ao item. São separados de perguntas e respostas nos artigos públicos da central de ajuda.

## Antes de começar

- Selecione o espaço de trabalho do arquivo e confira se sua função permite acessar **Arquivos**.
- O arquivo precisa estar visível na árvore de pastas permitida. Regras de itens ocultos e pastas bloqueadas também protegem a conversa.
- Use comentários para dar sua opinião sobre o arquivo. Não cole senhas, URLs privadas de compartilhamento, chaves de API nem outros segredos.
- Cada comentário pode ter até 5.000 caracteres. Um contador aparece perto do limite.

## Etapas: abra a conversa do arquivo

1. Abra **Arquivos** e localize o arquivo desejado.
2. Abra o menu e escolha **Comentários**. Um indicador de contagem também abre a conversa se já houver mensagens.
3. Confira o nome no topo. Em telas maiores, o painel direito também mostra detalhes e ações de visualizar ou baixar.
4. Leia a conversa de comentários antes de opinar. Mensagens são agrupadas por data e autor, das mais antigas às mais novas.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversa do dosya sobre o PDF fictício Launch review, com quatro comentários, respostas citadas e painel de detalhes do arquivo." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A conversa fica ligada ao arquivo. As citações nas respostas mantêm a relação com o comentário de origem. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Publique um comentário ou resposta

1. Escreva uma nota breve com uma ação clara em **Escreva uma mensagem…**.
2. Selecione o botão de enviar ou pressione **Enter**. Pressione **Shift+Enter** para começar uma nova linha. Enquanto um método de entrada estiver compondo texto, ou com a lista de menções aberta, **Enter** confirma essa escolha em vez de enviar.
3. Para responder a um comentário específico, passe o ponteiro sobre a mensagem e escolha **Responder**. No painel de comentários da prévia do arquivo, **Responder** aparece apenas em comentários principais.
4. Confira a barra **Respondendo a** acima do campo. Na página de comentários, ela mostra o autor e uma prévia do comentário escolhido. O painel de prévia mostra apenas o nome do autor.
5. Escreva e envie a resposta. Feche a barra de resposta, ou escolha **Cancelar** no painel de prévia, se quiser voltar a escrever um comentário principal.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-reply-2026-10-12.webp"><img src="/screenshots/file-comment-reply-2026-10-12.webp" alt="Conversa no dosya com barra Replying to Maya Chen acima do campo de mensagem." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Confira se a barra de resposta mostra a pessoa certa antes de enviar. A resposta pronta inclui uma citação breve do comentário de origem. <a href="/screenshots/file-comment-reply-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Edite ou exclua um comentário

1. Aponte para um dos seus balões de mensagem.
2. Escolha **Editar**, altere o texto e escolha **Salvar**. A conversa marca a mensagem como **editado**.
3. Escolha **Excluir** para remover seu comentário.
4. A página de comentários e o painel de prévia mostram **Editar** e **Excluir** apenas nos seus comentários. Proprietários e admins do espaço de trabalho também podem excluir comentários de outras pessoas com uma requisição direta `DELETE /api/comments/{id}` à API, mas nenhuma das telas oferece um controle para isso. Outros membros não podem editar nem excluir comentários de outras pessoas.
5. Leia as respostas antes de excluir a mensagem de origem. Excluir um comentário também remove as respostas ligadas a ele.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-author-controls-2026-10-12.webp"><img src="/screenshots/file-comment-author-controls-2026-10-12.webp" alt="Conversa do arquivo no dosya com controles Reply, Edit e Delete junto do comentário fictício da pessoa conectada." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Na página de comentários, é possível responder a qualquer comentário visível. Editar e Excluir aparecem apenas nas suas mensagens. <a href="/screenshots/file-comment-author-controls-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Visibilidade e limites de permissão

A leitura e a publicação de comentários seguem o acesso ao arquivo ou à pasta no espaço de trabalho. O membro precisa continuar no espaço, ter acesso a Arquivos, estar dentro do limite de pasta e passar pelas verificações de item oculto e bloqueio da pasta superior.

Alterar um comentário que você já escreveu segue uma regra própria: você precisa ser o autor e continuar sendo membro do espaço de trabalho. Um membro que depois foi restrito a uma pasta ou perdeu o acesso por um bloqueio ainda pode corrigir ou excluir o que escreveu, mas adicionar uma nova menção repete todas as verificações de acesso. Um proprietário ou admin que exclui o comentário de outra pessoa precisa apenas dessa função no espaço de trabalho.

Uma senha no próprio arquivo não torna os comentários públicos. Eles continuam sendo um recurso do espaço de trabalho que exige autenticação. Destinatários de compartilhamentos públicos não recebem essa conversa pelo link.

O texto aparece como texto simples com quebras de linha. Uma URL digitada no comentário não é um mecanismo privilegiado de compartilhamento e não muda o acesso ao destino.

## Resultado esperado

A nova mensagem aparece na conversa do arquivo escolhido. As respostas indicam a mensagem de origem, as mensagens editadas têm o marcador **editado**, e **Editar** e **Excluir** aparecem apenas nas suas mensagens. Outros membros com acesso veem a mesma conversa depois que ela é atualizada.

## Solução de problemas

**Comentários não aparece.** Confirme a visualização de arquivos ativos e sua permissão para acessar Arquivos. Abra o menu do arquivo ou o indicador de contagem de comentários.

**A conversa diz que o arquivo não foi encontrado.** Ele pode ter sido movido para fora do seu limite de pastas, ocultado de você ou removido. Peça ao proprietário para confirmar o local e a visibilidade atuais.

**A conversa informa pasta bloqueada.** Desbloqueie a pasta pai protegida e reabra a conversa. Como ela pode conter detalhes do arquivo, o bloqueio da pasta pai também vale para os comentários.

**Editar ou Excluir não aparece.** Os dois controles aparecem apenas nos seus comentários. Para excluir mensagens alheias, é preciso ser proprietário ou admin e fazer uma requisição direta à API.

**Um comentário longo não é enviado.** Reduza o texto para até 5.000 caracteres. Inclua o trabalho detalhado no próprio arquivo e use o comentário para explicar a ação pedida.

**Uma mensagem não apareceu.** Confira a conexão, recarregue a conversa de comentários e não envie o mesmo texto repetidamente até saber se a primeira requisição deu certo.

## Perguntas frequentes

### Posso editar ou excluir meu comentário?

Sim. Aponte para sua mensagem para ver **Editar** e **Excluir**. Mensagens editadas são marcadas, e excluir a mensagem de origem remove suas respostas.

### Quem pode ver um comentário de arquivo?

Membros com acesso ao item podem ler a conversa de comentários. Itens ocultos, limites de pasta e pastas pai bloqueadas podem retirar o acesso.

### As perguntas da central de ajuda fazem parte desta conversa?

Não. Comentários de arquivos são conteúdo de colaboração do espaço de trabalho. Perguntas da central de ajuda são uma área de suporte separada e moderada.

## Guias relacionados

- [Bloqueie ou oculte um arquivo e entenda o acesso](/files/lock-and-hide)
- [Use o histórico de versões e restaure uma versão anterior](/files/version-history)
- [Organize arquivos com pastas, favoritos e grupos](/files/organize-files)
- [Fale com o suporte com informações úteis](/troubleshooting/contact-support)
