---
{
  "articleId": "hc-workspace-member-choose-role",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha uma função no espaço de trabalho antes de convidar alguém",
  "summary": "Antes de convidar alguém, escolha uma função predefinida ou personalizada, respeite o limite de permissões de quem convida e teste o menor acesso necessário para a tarefa.",
  "category": "workspaces",
  "articleSlug": "workspace-member-choose-role",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/invite/[token].ts e apps/api/src/lib/role-rank.ts. Nenhum convite em produção foi criado.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "escolher função de membro no espaço de trabalho",
    "ciclo de participação de membros no espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "15673f53a307bd8f9011b34cd12dbc8cb5a7e34bb2b01d1ffe4bb5ca907faf26"
}
---
A função salva no convite define as permissões do novo membro ao aceitar. Escolha pelas ações concretas que ela permite: o nome de uma função personalizada, sozinho, não informa seu nível de segurança.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" alt="Mapa da escolha de função em quatro etapas: requisitos da tarefa, permissões e restrições, convite ao e-mail exato e conferência definitiva em Pending invites e Team." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use Pending invites e Team para conferir uma função personalizada. A página pública de aceitação pode mostrar Member mesmo aplicando a função personalizada salva. <a class="workflow-map-full" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Sua conta precisa de **Convidar membros** e só pode oferecer funções cujas permissões ativas você também tenha.
- Não é possível atribuir **Proprietário** por convite. Use o fluxo de trabalho de transferência de propriedade.
- Um convite direto por e-mail vale por sete dias e fica vinculado ao endereço do destinatário.

## Etapas

1. Liste as páginas, ações de arquivos, tarefas de equipe e acessos por protocolo de que a pessoa realmente precisa.
2. Abra **Ver permissões da função** de cada opção e confira os 36 controles e as restrições de IP, horários de atividade ou uso.
3. Prefira a função mais limitada que permita a tarefa. Lembre-se de que acesso a páginas e permissões de ações são separados.
4. Abra **Equipe → Convidar para o espaço de trabalho → Convidar por e-mail** e adicione o endereço exato do destinatário.
5. Escolha a função revisada em **Função** e selecione **Enviar convite**.
6. Confirme **Convites enviados**, confira a função exata na nova linha de **Convites pendentes** e verifique a função do membro que aceitou em **Equipe**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referência para escolher uma função antes de convidar alguém: página da equipe da dosya com membros, funções e estados dos convites no espaço de trabalho." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para escolher uma função antes de convidar alguém: página da equipe da dosya com membros, funções e estados dos convites no espaço de trabalho. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites das funções

A função predefinida **Leitor** é voltada à leitura, **Membro** atende a tarefas comuns de arquivos e **Administrador** gerencia membros e conteúdo do espaço de trabalho. Confira as permissões reais, sem confiar só nesses resumos. Funções personalizadas podem combinar entradas do registro, respeitando o limite de permissões de quem cria.

O destinatário não pode mudar a função oferecida ao aceitar. O GET da página do convite rotula toda função personalizada como **Member**, mas o POST de aceitação aplica o identificador da função personalizada salva. Confira a função em **Convites pendentes** antes da aceitação e na linha do membro em **Equipe** depois. Se a linha pendente estiver incorreta, revogue-a e emita um novo convite. Reenviar mantém a função original.

## Resultado esperado

As linhas pendente e aceita em Equipe mostram a função desejada, suas permissões cabem no limite de quem convida e o membro pode trabalhar sem acesso administrativo que não tenha relação com a tarefa.

## Solução de problemas

**Você não tem permissão para convidar com esta função.** Selecione uma função cujas permissões você tenha por completo ou peça a um administrador com acesso mais amplo.

**Função inválida.** Recarregue Equipe. A função personalizada pode ter sido excluída ou pertencer a outro espaço de trabalho.

**Já há um convite pendente para este e-mail.** Confira a linha e reenvie ou revogue o convite, sem criar uma duplicata.

**A página de aceitação mostra Member para uma função personalizada.** É uma limitação de exibição do GET público do convite. Só conclua a aceitação após conferir **Convites pendentes**. Depois confirme a função salva em **Equipe**.

## Guias relacionados

- [Convide um membro para a equipe](/workspaces/invite-team)
- [Remova um membro](/workspaces/member-removal)
