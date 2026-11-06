---
{
  "articleId": "hc-comments-edit-own-comment",
  "locale": "pt-br",
  "revision": 1,
  "title": "Edite seu comentário em um arquivo",
  "summary": "Edite seu comentário, mantenha ou mude as menções e entenda limites ao salvar, verificações de acesso, falhas e a ausência de uma ação para desfazer.",
  "category": "files",
  "articleSlug": "comments-edit-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, apps/web/src/pages/comments.tsx, apps/mobile/app/comments.tsx, apps/mobile/src/comments/thread.ts, apps/api/src/pages/api/comments/[id].ts, apps/api/src/lib/comments/gate.ts e nos testes unitários das rotas. Nenhum comentário em produção foi editado.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "editar meu comentário no arquivo",
    "comentários e respostas em arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8f208fadc683beadb101606ab6361e9db4cc3808e09a1521c621734a7881b977"
}
---
Editar substitui o texto armazenado de um comentário seu. Não cria histórico visível de revisões, não muda a mensagem de origem nem move o marcador de tempo ou página de PDF. O editor disponível depende de onde você abriu a conversa.

<figure class="help-screenshot"><a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp" alt="Fluxo de edição: partir de Edit para o campo preenchido, botão Save e texto corrigido após atualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abra só seu comentário, corrija o texto preenchido e confira a conversa após salvar com sucesso. <a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra a conversa correta do arquivo e ache um comentário da conta conectada.
- Só o autor vê **Editar**. Proprietários e admins podem excluir comentários alheios, mas não editá-los. O autor também precisa continuar membro do espaço de trabalho.
- Copie antes trechos originais importantes para outro local. O produto armazena o texto substituto e não tem visualizador de revisões de comentários.

## Etapas

1. Use o editor que já mostra a conversa:
   - Na página **Comentários** separada do navegador, passe o cursor sobre seu balão e escolha **Editar**. O campo simples muda só o texto. Use **Salvar** ou **Cancelar**.
   - No painel de comentários da prévia web, escolha **Editar** sob seu comentário. O campo com menções abre com o texto e as identidades mencionadas atuais.
   - No celular, escolha **Editar** sob seu balão. O campo de edição, **Cancelar** e **Salvar** ficam dentro dele.
2. Corrija o texto preenchido. Em todas as telas, o texto salvo após remover espaços no início e no fim precisa ter de 1 a 5.000 caracteres.
3. Só no painel da prévia, confira @menções. O contador aparece acima de 4.500 caracteres. Escape cancela se o seletor de menções estiver fechado. Salvar envia a lista ativa. São aceitos até 20 destinatários distintos, e as novas pessoas mencionadas precisam ter acesso ao alvo.
4. Na página Comments separada ou no celular, salve a edição só de texto. Esses clientes omitem `mention_user_ids`, então a API mantém as menções armazenadas, sem removê-las nem revalidá-las.
5. Aguarde recarregar e compare o texto exibido com a correção desejada. A página Comments separada e o celular mostram **edited**. O painel de prévia atualiza o texto sem mostrar esse marcador.

A API retorna “You can only edit your own comments” para outro autor, “Comment not found” para ID ausente, “Comment body is required” para texto vazio e “Comment too long (max 5000 characters)” acima do limite. Toda edição exige autoria e participação atual no espaço de trabalho. Só a requisição com menções da prévia também verifica acesso a Arquivos, limite de pasta, estado oculto e bloqueios de pastas acima.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversa de comentários do arquivo para comparar o texto corrigido com o autor e as respostas ao redor após recarregar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Recarregar mantém a posição do comentário na conversa e mostra o texto recém-armazenado. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O comentário mantém o mesmo ID e a mesma posição na conversa e mostra o texto substituto sem espaços no início e no fim. Data de criação, mensagem de origem e marcador ficam intactos. Data de atualização e estado de edição mudam.

Não é possível desfazer com um clique. Para recuperar uma versão anterior, edite de novo e cole o texto salvo em separado.

## Solução de problemas

**Editar não aparece.** Confira se o autor do comentário é sua conta atual. Administradores não têm permissão especial para reescrever texto alheio.

**Não foi possível salvar após mudar o acesso.** Primeiro confirme que ainda é membro. Editar com menções na prévia também exige passar pelas regras de visibilidade. Restaure acesso legítimo ou remova a mudança de menção antes de tentar numa tela de edição só de texto.

**A correção continua no campo.** Isso indica que a requisição não deu certo. O navegador mantém o modo de edição, e o celular mantém o texto após a falha da requisição. Resolva o erro mostrado antes de tentar de novo.

## Guias relacionados

- [Comente em um arquivo](/files/comments-and-replies)
- [Visualize arquivos](/files/preview-files)
