---
{
  "articleId": "hc-workspace-invite-link-policy-test",
  "locale": "pt-br",
  "revision": 1,
  "title": "Testar a política de um link de convite do espaço de trabalho",
  "summary": "Teste um link de convite em sessão privada. Confira a função atribuída, a validade e o limite de usos. Após validar, revogue o link descartável.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-link-policy-test",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invite-link.ts, apps/api/src/pages/api/join/[token].ts e packages/test-harness/tests/team.int.test.ts. Links de convite em produção não foram usados.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "teste de política de link de convite do espaço de trabalho",
    "segurança de convites do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "44da1cd6bd6d1c3aa3835fa8dd5bbb836decad6fc67c14fcfc12a91275c29cc3"
}
---
O link de convite dá acesso a quem o possui: um não membro elegível, que não seja seu criador, pode entrar com a função salva até que a expiração, o esgotamento dos usos, a revogação ou o limite de membros impeçam a entrada. Membros atuais recebem `already_member`. Mesmo após sair, o criador não pode usar a própria URL para entrar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: função e limites salvos, revisão do link ativo, teste com não membro elegível e, por fim, remoção do membro e revogação do link." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Teste com alguém que não seja membro nem tenha criado o link. Membros atuais e o criador não comprovam o comportamento de aceitação. <a class="workflow-map-full" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Para o teste, você precisa de **Convidar membros** e só pode criar links para funções dentro do seu próprio limite de permissões.
- Escolha uma conta descartável que não seja membro do espaço de trabalho nem tenha criado o link.
- Na web, os usos são Ilimitado, 1, 5, 10, 25 ou 100. A validade é Nunca, 1, 7, 30 ou 90 dias.

## Etapas

1. Abra **Equipe → Convidar para o espaço de trabalho → Link de convite** no espaço de trabalho correto.
2. Escolha **Função para novos membros**, **Máximo de usos** e **Expira**. Selecione **Criar link**.
3. Em **Links de convite**, confira função, contagem de usos e validade antes de copiar a URL.
4. Abra a URL em uma sessão privada do navegador, entre com a conta descartável e confira o espaço e a função mostrados antes de participar.
5. Aceite uma vez, volte a **Equipe** e confira a linha do novo membro e o aumento da contagem de usos.
6. Remova o membro descartável, se for apropriado, e selecione **Revogar** no link testado. Essa URL não deve ser usada de novo.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Referência para testar a política de um link de convite: lista de convites pendentes do dosya com destinatário, função e controles do convite." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Referência para testar a política de um link de convite: lista de convites pendentes do dosya com destinatário, função e controles do convite. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites e segurança

A API aceita `max_uses` inteiro de 1 a 10.000, ou null para usos ilimitados, e `expires_in_days` de 1 a 3.650, ou null para não expirar. A interface oferece uma lista menor de opções prontas. A função atribuída não pode ser de proprietário nem conceder permissões que o criador não tem.

Remover a pessoa que entrou no teste não revoga o link automaticamente. A revogação é irreversível para essa URL, cria um evento de atividade e não remove quem já entrou.

## Resultado esperado

A sessão privada mostra o espaço de trabalho e a função desejados. Uma aceitação bem-sucedida aumenta os usos, e a URL descartável revogada já não permite a entrada de outra conta.

## Solução de problemas

**You don’t have invite permission.** A função atual não tem **Convidar membros**.

**You don’t have permission to invite this role.** Escolha uma função cujas permissões estejam contidas nas suas.

**O link recusa a entrada.** Pode ter expirado, sido revogado, atingido o limite de usos ou de membros do espaço de trabalho. Confira a linha do link ativo antes de criar outro.

**A conta conectada não serve para o teste.** Um membro atual recebe `already_member`. Um ex-membro que criou o link recebe **You created this invite link. Ask another member to invite you.** Use outra conta que não seja membro.

## Guias relacionados

- [Revise convites pendentes](/workspaces/workspace-pending-invites)
- [Use links de convite](/workspaces/invite-links)
