---
{
  "articleId": "hc-desktop-vault-members",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira membros do Vault no app para computador",
  "summary": "Confira os membros do Vault, convide quem já usa o dosya, revogue acesso com troca de chaves e entenda as permissões e os limites.",
  "category": "desktop",
  "articleSlug": "desktop-vault-members",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente com apps/desktop/src/renderer/components/vault/VaultMembers.tsx, apps/desktop/src/renderer/lib/vault/engine.ts, packages/e2ee-client/src/workspace.ts e apps/api/src/pages/api/e2ee/role-gates.unit.test.ts. O comportamento em produção não foi testado e nenhuma ação foi feita em produção.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "membros do Vault no computador",
    "Vault no app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "97f52ea45d08fc6f8de660c77947a6773acf807c7924865f1d92794bc04069e4"
}
---
A caixa de diálogo **Membros** lista as contas cujas chaves de criptografia abrem o Espaço selecionado. Compartilhar sela a chave do Espaço para a chave pública de criptografia de alguém que já usa o dosya. O dosya armazena essa concessão de acesso selada sem conhecer a chave do Espaço.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de membros do Vault no computador com lista de membros, campo de convite por e-mail e confirmação de revogação." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira o nome do espaço selecionado e o e-mail do membro antes de conceder ou revogar acesso criptografado. <a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Desbloqueie o Vault e abra o Espaço desejado. O título da caixa de diálogo é **Membros: _nome do espaço_**.
- O destinatário já precisa ter uma conta do dosya e uma identidade E2EE. Se o diretório de chaves não tiver identidade para esse e-mail, o app informa **Essa pessoa ainda não configurou a criptografia**.
- Num Espaço vinculado a um espaço de trabalho de armazenamento, visualizar exige **view_team_members**, convidar exige **invite_members** e revogar outra pessoa exige **manage_roles**. Espaços antigos sem escopo usam a participação no Espaço criptografado, pois não há função de espaço de trabalho para consultar.
- O Vault não exige um plano separado. As funções do espaço de trabalho e a participação atual no Espaço controlam essas ações.

## Etapas

1. Clique em **Membros** no Espaço aberto. Ache seu e-mail. A lista o marca com **você** e não mostra botão de revogação nessa linha.
2. Para convidar alguém, digite o e-mail exato da conta no campo **colega@exemplo.com** e escolha **Convidar**. Pressionar Enter faz o mesmo.
3. Confirme a identidade da pessoa por outro canal antes de compartilhar. O aviso diz: **O acesso é concedido pela confiança no primeiro uso. Verifique o contato por outro canal. A proteção automática por transparência de chaves está a caminho.**
4. Confira se o novo e-mail aparece na lista. O destinatário encontra o Espaço em **Compartilhados comigo** após o app para computador atualizar a lista de participação. Nenhum arquivo em texto em claro é enviado por e-mail.
5. Para remover outro membro, selecione **Revogar acesso**, leia **Revogar o acesso?** e escolha **Revogar** só depois de conferir o e-mail e o nome do Espaço.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão geral do Vault com chaves criptografadas de espaços seladas separadamente para cada membro autorizado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Cada membro autorizado recebe uma concessão de acesso com a chave selada, em vez da chave de criptografia do espaço em texto em claro. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que muda ao revogar o acesso

Revogar o acesso troca a chave do Espaço e sela de novo os registros de arquivos e pastas para cada membro restante. Um Espaço grande pode ficar ocupado por um tempo perceptível. Mantenha o dosya aberto até a lista se atualizar. A pessoa removida não consegue ler conteúdo futuro. Tudo o que já baixou continua com ela, sem possibilidade de recolher essas cópias.

O membro conectado não pode revogar o próprio acesso: a interface omite **Revogar acesso** na linha dele, e o cliente de criptografia rejeita a autorrevogação antes de enviar a troca de chaves. Outro membro atual pode selecionar o criador do Espaço na lista, mas o endpoint de troca rejeita a requisição com **The creator of this workspace cannot be revoked**. A revogação afeta a segurança e não é desfeita automaticamente. Se a remoção foi um engano, o acesso precisa ser concedido de novo com uma nova chave selada.

## Solução de problemas

- **You don’t have permission to view members of this workspace**: peça **view_team_members** a um administrador do espaço de trabalho.
- **You don’t have permission to add members to this workspace**: um proprietário ou gestor de funções precisa conceder **invite_members** ou fazer o convite.
- **You don’t have permission to remove members from this workspace**: a função atual não tem **manage_roles**.
- **Erro ao revogar.** mantém a participação existente. Tente de novo após restaurar a conexão ou permissão. Não presuma que a troca de chaves terminou.
- **Ainda não há membros.** pode significar que a requisição da lista não trouxe linhas visíveis. Confira se você ainda participa e reabra o Espaço antes de tentar conceder acesso.

## Resultado esperado

A lista reflete uma concessão de acesso ou uma revogação concluída. Quem foi convidado recebe acesso criptografado pelas próprias chaves. A conta revogada perde acesso futuro ao Espaço após a troca bem-sucedida das chaves. Cópias já exportadas continuam fora do controle do dosya.

## Guias relacionados

- [Entenda o Vault](/files/vault-overview)
- [Recupere o Vault](/files/vault-recovery)
