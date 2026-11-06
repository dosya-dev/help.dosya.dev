---
{
  "articleId": "hc-workspace-invite-review-pending",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revise todos os convites pendentes do espaço de trabalho",
  "summary": "Audite todos os convites pendentes do espaço de trabalho, identifique acessos inesperados e revogue ou substitua links vinculados ao e-mail antes da aceitação.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-review-pending",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base na tela Equipe, nas rotas de listagem e aceitação de convites, nos avisos de revogação, nas permissões exigidas e nos testes do ciclo de convites. Nenhum link de convite em produção foi aberto.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "revisar convites pendentes do espaço de trabalho",
    "segurança dos convites do espaço de trabalho",
    "auditar convites pendentes",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "47c6104b1ee3d12045ee7a0682ccf6d90b776bc08dd380a3697b819371a317b1"
}
---
Uma auditoria periódica de convites identifica acessos que ainda não viraram participações no espaço de trabalho. Trate cada link ativo como uma credencial pendente: ele pode adicionar o destinatário com a função escolhida até o fim do prazo de sete dias ou a revogação por um administrador.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp" alt="Fluxo de auditoria que confere cada convite pendente do espaço de trabalho com a pessoa aprovada, a função, quem convidou e a validade." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira toda a lista de convites ativos e revogue os que já não correspondem a um pedido de acesso aprovado. <a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Prepare a auditoria

Use uma conta com **Acessar equipe** e **Ver membros da equipe** para abrir **Equipe**. Para revogar um convite ou emitir outro, a mesma conta precisa de **Convidar membros**. Confira o indicador do espaço de trabalho antes de registrar os resultados, sobretudo se sua conta participa de vários espaços.

Consulte nos registros de pessoal ou de fornecedores o destinatário aprovado, a função prevista, o responsável pelo pedido e o período de acesso necessário. O produto mostra quem enviou e o tempo restante, mas não determina se o pedido da organização continua válido.

O convite por e-mail é vinculado à identidade. Na aceitação, o dosya compara o e-mail da conta conectada com o do convite. Se houver divergência, retorna **This invite was sent to _invited address_. You're logged in as _current address_. Please log in with the correct account.**

## Etapas

1. Registre a contagem **Convites pendentes · N** para identificar inclusões ou remoções durante a revisão.
2. Confira se cada e-mail em **Convites pendentes** pertence a uma pessoa aprovada no momento.
3. Compare **Invited by** com o solicitante esperado. Investigue **Desconhecido** ou um remetente desconhecido antes de manter o link ativo.
4. Confira as permissões da função indicada. Para uma função personalizada, abra a visualização de permissões, que é só para leitura, e confira os acessos a páginas, arquivos, compartilhamento, equipe e protocolos.
5. Leia o valor de **expires in**. Mantenha um convite prestes a expirar ativo só se a pessoa ainda precisar entrar.
6. Revogue convites com endereço errado ou função com acesso excessivo. Revogue também os destinados a um prestador que saiu ou ligados a pedidos duplicados ou sem justificativa.
7. Atualize **Equipe** e confira a nova contagem de pendentes com sua lista aprovada.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Lista de convites pendentes do espaço de trabalho com e-mails dos destinatários, funções, validade e controles usados na auditoria de acesso." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A auditoria termina quando cada convite visível corresponde a um pedido de acesso atual e aprovado, com a função correta. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Corrija um problema encontrado

Selecione **Revogar** e confirme na caixa de diálogo se algum campo que não pode ser alterado estiver errado. A revogação é imediata e irreversível. A URL antiga não pode ser reativada. Crie outro convite por e-mail com o endereço ou a função correta depois que o registro indesejado sair da lista de ativos.

Use **Reenviar** só para um pedido válido cujo destinatário não recebeu a mensagem. Isso não prorroga o prazo e só pode ser feito uma vez a cada cinco minutos por convite. **Copiar link** permite a entrega manual controlada, mas revela a mesma URL ativa acessível a quem a tiver. Envie-a apenas ao destinatário aprovado.

Não é possível criar outro convite ativo para o mesmo e-mail no mesmo espaço de trabalho. O dosya informa **An invite is already pending for this email**. Se a pessoa já entrou, o endpoint de criação retorna **This person is already a member**. Revise a função do membro em vez de emitir outro convite.

Após a revogação, uma conta existente associada ao endereço convidado recebe um aviso de cancelamento no app. Quem não tem conta não recebe uma mensagem separada de revogação. Registre a aprovação da organização e as evidências fora do dosya se sua política de revisão de acesso exigir. A página Equipe mostra o estado atual no produto, sem atestar conformidade.

## Resultado esperado

A contagem atualizada de pendentes corresponde à lista de convites aprovados. Cada convite ativo tem um destinatário autorizado e uma função com o acesso mínimo necessário. Todas as URLs rejeitadas deixam de funcionar imediatamente após a revogação.

## Guias relacionados

- [Confira convites pendentes](/workspaces/workspace-pending-invites)
- [Use links de convite](/workspaces/invite-links)
