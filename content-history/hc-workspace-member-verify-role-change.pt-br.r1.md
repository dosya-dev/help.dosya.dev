---
{
  "articleId": "hc-workspace-member-verify-role-change",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira o acesso após alterar a função de um membro",
  "summary": "Confira o acesso efetivo de um membro após mudar sua função, considere o tempo de atualização do cache de permissões e confirme as ações mantidas e removidas.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-role-change",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/team/role-copy.ts e packages/test-harness/tests/roles-enforcement.int.test.ts. As funções em produção não foram alteradas.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "conferir alteração de função de membro no espaço de trabalho",
    "ciclo de participação de membros no espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "6c4936f8c3a9388a47c81990b87efd638d34130319980662f353dd0a5dfb7fae"
}
---
Uma mudança de função bem-sucedida atualiza a participação na hora, mantém a pasta de acesso restrito e envia à pessoa afetada um aviso com as funções anterior e nova e as permissões perdidas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: função salva, restrição a pastas mantida, atualização do cache em um minuto e uma ação que deixou de ser permitida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirme se mudar só a função mantém os limites de acesso, aguarde a atualização dos caches e registre a recusa exata da permissão removida. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Obtenha os nomes das funções anterior e nova esperadas e a lista de permissões concedidas ou perdidas.
- Use uma sessão de membro sob seu controle. Não deduza o acesso só pela presença de itens na navegação.
- Aguarde cerca de 60 segundos para a atualização dos caches distribuídos de permissões e participação.

## Etapas

1. Abra **Equipe** e confirme se a linha do membro mostra a nova função desejada.
2. Confira a linha abaixo da função: ela deve mostrar **Espaço de trabalho inteiro** ou o nome da pasta existente. Mudar só a função não pode limpar essa configuração.
3. Peça ao membro que abra o aviso de mudança de função e compare as funções anterior e nova e o resumo de acesso perdido com a mudança planejada.
4. Aguarde até um minuto e recarregue todas as abas abertas do dosya ou reconecte o cliente do protocolo em teste.
5. Execute uma ação recém-permitida ou cuja permissão foi mantida intencionalmente. Use um arquivo ou link descartável se a operação tiver efeitos sobre os dados.
6. Tente uma ação que o membro não deve mais ter permissão para executar e registre o controle ausente ou a recusa exata, sem repetir tentativas destrutivas.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referência para conferir o acesso após alterar uma função: página da equipe da dosya com membros, funções e estados dos convites no espaço de trabalho." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para conferir o acesso após alterar uma função: página da equipe da dosya com membros, funções e estados dos convites no espaço de trabalho. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Interprete o resultado

Nomes de funções não comprovam permissões. A API consulta as permissões reais. Faixas de IP, horários de atividade, limites de uso e restrição a pastas podem impor outras restrições. As permissões de páginas também controlam a entrada separadamente das permissões de ações.

Outro responsável autorizado pode reverter a função depois, mas ações concluídas enquanto uma função mais ampla estava ativa não são desfeitas automaticamente.

## Resultado esperado

A linha em Equipe, o aviso e os testes na sessão do membro concordam: as tarefas previstas funcionam, as removidas ficam indisponíveis e a restrição a pastas anterior continua valendo.

## Solução de problemas

**Uma ação permitida ainda é recusada.** Confira o acesso à página, a pasta de acesso restrito, as condições da função e os limites de uso antes de editar as permissões de novo.

**Uma ação removida ainda funciona.** Aguarde a atualização dos caches, recarregue ou reconecte e confira se a requisição usa o espaço de trabalho desejado.

**O membro não consegue restaurar o acesso.** Ninguém pode mudar a própria função. Outro responsável precisa atribuir uma função elegível diferente.

## Guias relacionados

- [Convide um membro para a equipe](/workspaces/invite-team)
- [Remova um membro](/workspaces/member-removal)
