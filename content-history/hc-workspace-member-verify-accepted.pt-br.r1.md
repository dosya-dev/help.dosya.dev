---
{
  "articleId": "hc-workspace-member-verify-accepted",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira um membro que acabou de entrar no espaço de trabalho",
  "summary": "Confirme que um convite virou uma participação ativa no espaço de trabalho, confira a função e as pastas permitidas e teste o acesso na sessão do próprio destinatário.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-accepted",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/api/src/pages/api/invite/[token].ts, apps/api/src/pages/api/team.ts, apps/api/src/lib/notifications/catalog.ts e packages/test-harness/tests/team.int.test.ts. Nenhuma conta em produção entrou em um espaço de trabalho.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "verificar membro com convite aceito no espaço de trabalho",
    "ciclo de participação de membros do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "bb6b2c246fd0b3f4aa13369abdedbf0d8e2e959f5c064c5df324a5f799545747"
}
---
Só pode aceitar o convite a conta conectada cujo e-mail corresponda ao do convite. O servidor cria a participação e marca o convite como aceito em conjunto. Depois, redireciona para o painel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: contagens antes da aceitação, remoção do convite pendente, linha completa do membro e testes de ações permitidas e excluídas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirme a aceitação tanto em Equipe quanto na sessão do destinatário. Só o desaparecimento do convite pendente não comprova as permissões efetivas. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Peça ao destinatário o e-mail da conta usada, sem solicitar credenciais.
- Anote o espaço de trabalho e a função esperados, além de qualquer limite de acesso a pastas previsto.
- Quem consulta Equipe precisa de **Acessar equipe** e **Ver membros da equipe**.

## Etapas

1. Abra **Equipe** no espaço de trabalho do convite e anote as contagens de **Membros** e **Convites pendentes**.
2. Peça ao destinatário que entre com o e-mail exato do convite, abra-o e selecione a opção de aceitar.
3. Recarregue Equipe e confira se o e-mail sumiu de **Convites pendentes**.
4. Encontre a pessoa em **Membros** e confira nome, e-mail, função e **Espaço de trabalho inteiro** ou o nome da pasta.
5. Abra o perfil do membro e confira **Entrou em** e **Última atividade**. O valor **Nenhuma atividade** é válido antes da primeira ação registrada.
6. Na sessão do destinatário, recarregue o cliente e teste uma ação que deve ser permitida e outra que deve ser negada.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referência para conferir um membro recém-adicionado: tela da equipe do espaço de trabalho da dosya com membros, funções e estados dos convites." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para conferir um membro recém-adicionado: tela da equipe do espaço de trabalho da dosya com membros, funções e estados dos convites. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que muda com a aceitação

Uma aceitação válida cria uma participação, marca o convite como aceito, registra `member_joined` e redireciona para `/dashboard`. Proprietários e administradores recebem um aviso de entrada com a pessoa, o espaço de trabalho, a função e o resumo das permissões.

Uma política de domínio ou o limite de membros do espaço de trabalho pode impedir a entrada sem consumir o convite. Se a pessoa já era membro, o dosya marca o convite como aceito e redireciona, sem criar uma participação duplicada.

## Resultado esperado

Equipe mostra um único membro ativo com a função e o alcance esperados. O convite pendente sumiu, e os testes de ações permitidas e negadas na sessão do destinatário correspondem à configuração efetiva.

## Solução de problemas

**This invite was sent to … You’re logged in as ….** Saia e entre com a conta do destinatário. O convite não pode ser transferido para outra conta.

**This invite has expired, been revoked, or already been accepted.** Peça a quem convidou que confira Equipe antes de emitir outro convite.

**O membro aparece, mas o acesso está desatualizado.** Espere cerca de 60 segundos, recarregue e teste de novo antes de mudar a função.

## Guias relacionados

- [Convide um membro para a equipe](/workspaces/invite-team)
- [Remova um membro](/workspaces/member-removal)
