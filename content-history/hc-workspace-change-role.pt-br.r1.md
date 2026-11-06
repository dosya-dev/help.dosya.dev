---
{
  "articleId": "hc-workspace-change-role",
  "locale": "pt-br",
  "revision": 1,
  "title": "Altere a função de um membro do espaço de trabalho",
  "summary": "Altere a função de outro membro do espaço de trabalho, respeite o limite de permissões e confira quando o novo acesso passa a valer e quando ele recebe os avisos de mudança.",
  "category": "workspaces",
  "articleSlug": "workspace-change-role",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14: seletor de funções de Equipe, regra de concessão, API de edição de membros, catálogo de notificações e testes de limites de atribuição e avisos. Nenhum membro ou espaço de trabalho em produção foi alterado.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "alterar função no espaço de trabalho",
    "alterar permissões da equipe",
    "função de acesso de um membro",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 6,
  "sourceHash": "3e292b5eee03108872a239b978c7caddca09924776a400d0328e994b9a9bea46"
}
---
Alterar a função substitui o conjunto de permissões do membro no espaço de trabalho. Ampliá-la pode expor mais arquivos ou controles administrativos. Reduzi-la pode retirar imediatamente o acesso a envios, compartilhamento, downloads, páginas ou protocolos. Confira as permissões reais de uma função personalizada, sem se basear só no nome.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" alt="Fluxo de alteração de função: escolha do membro, conferência das funções atribuíveis, acesso salvo e notificação ao destinatário." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quem gerencia funções escolhe uma função elegível para outro membro e confere as permissões alteradas na sessão dessa pessoa. <a class="workflow-map-full" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Quem pode alterar uma função

A conta que faz a alteração precisa de **Gerenciar funções** no espaço de trabalho de destino. A página **Equipe** também exige **Acessar equipe** e **Ver membros da equipe**. O seletor de funções aparece só na linha de outro membro que não seja proprietário. Sua linha e a do proprietário atual mostram apenas rótulos.

O dosya limita as permissões atribuíveis: toda permissão ativa na função de destino precisa ser concedida também a quem faz a atribuição. A regra vale para funções predefinidas e personalizadas. **Proprietário** nunca aparece como opção atribuível, pois a propriedade muda pelo controle separado de transferência.

Antes de reduzir permissões, confirme se outra pessoa de confiança manterá **Gerenciar funções**. Ninguém pode alterar a própria função. Quem perder o acesso administrativo não poderá restaurá-lo com a mesma conta.

## Etapas

1. Selecione o espaço de trabalho correto e abra **Equipe**.
2. Em **Membros**, encontre a pessoa pelo nome e e-mail. Não use a linha marcada como **você**.
3. Abra o seletor **Função de _nome do membro_** na coluna **Função**.
4. Escolha a função predefinida ou personalizada desejada. Funções acima das suas permissões ficam ausentes ou desativadas.
5. Aguarde a mensagem **Função atualizada**, que informa o nome do membro e sua nova função.
6. Peça ao membro que recarregue as abas abertas do dosya e teste uma ação que deve continuar permitida e outra que deve ficar bloqueada.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Tabela de membros de Team com seletor de funções ao lado de um membro não proprietário e acesso a todo o espaço de trabalho indicado abaixo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O seletor de funções altera as permissões sem remover a participação nem limpar uma restrição a pastas existente. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que muda para o membro

A nova função é salva na hora. O membro afetado recebe uma notificação importante no app, e-mail e notificação push, quando ativados. O aviso informa as funções anterior e nova, o autor da ação, o acesso agora disponível e as permissões perdidas. Os administradores do espaço de trabalho recebem um registro separado no app.

Alterar só `role_id` mantém a configuração **Limitar a uma pasta** do membro. As permissões da função e a restrição a pastas valem em conjunto: escolher uma função mais ampla não estende o acesso além da pasta atribuída.

Apps abertos podem manter brevemente um resultado antigo de permissões. A notificação pede explicitamente que o membro recarregue. Os caches distribuídos podem levar cerca de 60 segundos para refletir a mudança. Se a função correta ainda se comportar como a anterior, aguarde um minuto, recarregue e repita uma ação representativa.

## Resolva uma alteração recusada

- **You don't have permission to manage this member** indica que quem age não tem **Gerenciar funções**.
- **You don't have permission to assign this role** indica que a função selecionada tem ao menos uma permissão que quem a atribui não tem. Peça ao proprietário que faça a alteração ou selecione uma função mais limitada.
- **You cannot change your own role** evita ampliar o próprio acesso ou perder o acesso por engano. Use outra conta autorizada.
- **Ownership is transferred, not assigned. Use the transfer control.** Use a transferência de propriedade do espaço de trabalho, não esta lista de funções.
- **Cannot change the workspace owner's role. Transfer ownership first.** Conclua a transferência e altere a função do antigo proprietário, se necessário.
- **Invalid role** pode indicar uma função excluída ou personalizada de outro espaço de trabalho. Recarregue **Equipe** e escolha na lista atual.

Outro membro que ainda tenha **Gerenciar funções** e respeite o limite de permissões pode reverter a mudança. O acesso retirado durante o intervalo continua indisponível até a atribuição de uma função que o permita de novo.

## Resultado esperado

A linha do membro mostra a função selecionada, os controles permitidos correspondem às permissões atuais, a restrição a pastas permanece como configurada e o membro recebe um aviso sobre a mudança de acesso.

## Guias relacionados

- [Funções do espaço de trabalho](/workspaces/roles)
- [Convide membros para a equipe](/workspaces/invite-team)
