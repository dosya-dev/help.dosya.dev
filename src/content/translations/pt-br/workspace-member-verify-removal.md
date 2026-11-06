---
{
  "articleId": "hc-workspace-member-verify-removal",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira se um ex-membro perdeu o acesso",
  "summary": "Confirme que um ex-membro perdeu o acesso ao espaço de trabalho, revise os links ainda ativos e entenda os efeitos irreversíveis da remoção e da limpeza de solicitações.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-removal",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/upload-request/departure.ts e packages/test-harness/tests/team.int.test.ts. Nenhum membro em produção foi removido.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "verificar remoção de membro do espaço de trabalho",
    "ciclo de participação de membros do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "64fef70408fb546522ac776dbe382fc7ee55df60a40fc2c8007432bc29658920"
}
---
Remover um membro exclui sua participação e invalida o cache dela. Os links de compartilhamento que criou continuam ativos. Favoritos, grupos e solicitações de arquivos abertas passam por limpezas separadas que podem falhar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: alvo que não é proprietário, revisão de links e solicitações restantes, aviso Member removed e testes de sessão negada e limpeza." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A remoção encerra a participação imediatamente. Confira a limpeza das solicitações de arquivos, que pode falhar, e revogue separadamente as URLs de compartilhamento ou solicitação ainda ativas. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- É preciso ter **Gerenciar funções** para remover outra pessoa. Um membro pode remover a si mesmo.
- O proprietário atual não pode ser removido antes da transferência de propriedade.
- Registre primeiro os links de compartilhamento e as solicitações de arquivos essenciais. Excluir a participação é uma ação irreversível.

## Etapas

1. Abra **Equipe**, confira a pessoa pelo nome e e-mail e confirme que não é o proprietário do espaço de trabalho.
2. Revise os links de compartilhamento ativos e as solicitações de arquivos abertas desse membro antes de selecionar a remoção.
3. Selecione o botão destrutivo de remover e releia o nome na caixa de diálogo **Remover membro**.
4. Confirme **Remover** e aguarde **Membro removido — Essa pessoa não tem mais acesso a este espaço de trabalho.**
5. Recarregue Equipe e confira se a pessoa saiu de **Membros** e se os administradores pertinentes recebem a atividade ou o aviso de remoção.
6. Na sessão do ex-membro, confirme que o espaço de trabalho está indisponível. Confira depois se as solicitações de arquivos criadas por ele foram revogadas e revogue manualmente as URLs de solicitação ou compartilhamento restantes.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referência para conferir a remoção de acesso de um ex-membro: tela da equipe do espaço de trabalho da dosya com membros, funções e estados dos convites." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para conferir a remoção de acesso de um ex-membro: tela da equipe do espaço de trabalho da dosya com membros, funções e estados dos convites. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Efeitos permanentes e acessos que permanecem

O registro de participação é excluído imediatamente e não pode ser restaurado. Para voltar, é preciso aceitar outro convite ou link. Favoritos, grupos de pastas e solicitações de arquivos criadas pelo membro passam por uma limpeza após a exclusão. Os erros dessa limpeza não são propagados, pois a remoção já é definitiva. Por isso, um administrador deve conferir se nenhuma solicitação ficou aberta.

Os arquivos existentes ficam no espaço de trabalho. Os links de compartilhamento criados pela pessoa continuam ativos, e o aviso aos administradores informa a quantidade deles. Só remover o membro não revoga os links.

## Resultado esperado

A pessoa removida não aparece em Equipe nem consegue reabrir o espaço de trabalho. Todas as solicitações de arquivos restantes são conferidas e revogadas. Os links de compartilhamento mantidos de propósito ficam documentados.

## Solução de problemas

**Cannot remove the workspace owner. Transfer ownership first.** Transfira a propriedade antes de tentar de novo.

**You don’t have permission to remove members.** Peça a alguém que tenha **Gerenciar funções**.

**Uma URL pública ainda abre.** A remoção de membros preserva os links de compartilhamento. Se o acesso não deve continuar, revogue o link específico em **Compartilhado**.

**Uma solicitação de arquivos do ex-membro ainda aceita envios.** A limpeza após a remoção pode falhar. Abra **Solicitações de arquivos**, identifique os registros criados pela conta e revogue cada URL restante.

## Guias relacionados

- [Convide um membro para a equipe](/workspaces/invite-team)
- [Remova um membro](/workspaces/member-removal)
