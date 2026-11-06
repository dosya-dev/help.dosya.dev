---
{
  "articleId": "hc-workspace-member-add-folder-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Defina o acesso a pastas de um membro do espaço de trabalho",
  "summary": "Limite outro membro do espaço de trabalho a uma pasta ativa, entenda o alcance nos diferentes clientes e confira o limite após a atualização dos caches distribuídos.",
  "category": "workspaces",
  "articleSlug": "workspace-member-add-folder-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, packages/test-harness/tests/member-anchor.int.test.ts e packages/test-harness/tests/roles-enforcement.int.test.ts. Nenhuma participação em produção foi alterada.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "definir acesso a pastas de membro do espaço de trabalho",
    "ciclo de participação de membros do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "38c32e354d7487aa3e77735a0b5b8e891043ba8e48b188a8fc50f172130754bf"
}
---
**Limitar a uma pasta** restringe o membro à pasta e às suas descendentes no app web, na sincronização para computador, no WebDAV e no S3. As permissões da função continuam determinando as ações disponíveis dentro da subárvore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: membro elegível, pasta de acesso restrito ativa, aviso Folder access updated e testes dentro e fora da subárvore." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Restrinja um membro que não seja o proprietário a uma pasta ativa, aguarde a atualização dos caches e teste os dois lados do limite em cada cliente usado por ele. <a class="workflow-map-full" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- O administrador precisa de **Acessar equipe**, **Ver membros da equipe** e **Gerenciar funções**.
- O membro não pode ser o proprietário do espaço de trabalho nem a conta que faz a alteração.
- Escolha uma pasta existente, fora da lixeira e no mesmo espaço de trabalho. Movê-la ou excluí-la depois pode mudar o alcance do acesso do membro.

## Etapas

1. Abra **Equipe**, encontre o membro pelo e-mail e confira a função e o estado **Espaço de trabalho inteiro**.
2. Na linha desse membro, selecione o botão de pasta com a dica **Definir acesso à pasta**.
3. Em **Acesso à pasta**, selecione **Escolher pasta…**, navegue pelo espaço de trabalho atual e escolha a pasta ativa desejada.
4. Leia **O que muda para essa pessoa**, selecione **Salvar** e aguarde **Acesso à pasta atualizado**.
5. Peça ao membro que recarregue. Os caches distribuídos de participação podem levar cerca de 60 segundos para deixar de usar a pasta de acesso restrito anterior.
6. Na sessão do membro, abra um item dentro da subárvore e tente acessar um item conhecido fora dela em cada cliente que ele usa.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referência para definir acesso a pastas de um membro: tela da equipe do espaço de trabalho da dosya com membros, funções e estados dos convites." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para definir acesso a pastas de um membro: tela da equipe do espaço de trabalho da dosya com membros, funções e estados dos convites. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Alcance e recuperação

O servidor recusa uma pasta inexistente ou de outro espaço com **Folder not found in this workspace**. Também retorna **The workspace owner cannot be confined to a folder** e **You cannot limit your own folder access**.

O membro restrito vê resultados limitados no painel, na pesquisa, no compartilhamento, nos arquivos, no WebDAV, no S3 e na sincronização para computador. Configurações do espaço de trabalho, Equipe e as atividades completas ficam indisponíveis. Selecionar **Limpar** e salvar restaura o alcance a todo o espaço. O membro não pode remover a própria restrição de dentro dela.

## Resultado esperado

A linha em Equipe mostra a pasta escolhida. Dentro dela, valem as permissões da função do membro. Recursos conhecidos fora da subárvore ficam ausentes ou têm o acesso negado em cada cliente usado.

## Solução de problemas

**Não foi possível atualizar**. Recarregue Equipe e confirme que a pasta ainda existe e não está na lixeira.

**O membro ainda vê um item de fora.** Aguarde cerca de um minuto, recarregue ou reconecte o cliente e repita o mesmo teste.

**O membro perdeu mais acesso que o esperado.** Confira a pasta de acesso restrito e a função. A restrição nunca concede permissões de arquivo, página ou protocolo que faltam.

## Guias relacionados

- [Convide um membro para a equipe](/workspaces/invite-team)
- [Remova um membro](/workspaces/member-removal)
