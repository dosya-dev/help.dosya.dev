---
{
  "articleId": "hc-vault-members",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conceda ou remova acesso a um Espaço do Vault",
  "summary": "Convide outro usuário do dosya para um Espaço criptografado, confirme o contato antes de confiar na chave e revogue o acesso futuro renovando as chaves.",
  "category": "files",
  "articleSlug": "vault-member-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Lista de membros do Vault, controle de convite, aviso de confiança no primeiro uso e confirmação de revogação revisados no app web local atual e no armazenamento de criptografia em 2026-10-12. Capturas usam membros representativos isolados.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "compartilhar Espaço do Vault",
    "membros do Vault",
    "convite para Espaço criptografado",
    "revogar acesso ao Vault",
    "renovar as chaves do Espaço",
    "confiança no primeiro uso"
  ],
  "sourceRevision": 1,
  "sourceHash": "0ae680468132bb4a86be121193a74abaa5b6328f0e3aaca309c81ab1e2341b7b"
}
---
O acesso ao Vault é concedido por Espaço criptografado. Convide a pessoa pelo email da conta no dosya usando o painel **Membros** do Espaço, confirme o contato por outro canal e revogue ali o acesso quando ele precisar terminar.

## Antes de começar

- Desbloqueie o Vault e abra o Espaço exato que quer compartilhar.
- Confirme o email da conta no dosya do destinatário por um canal confiável.
- Peça ao destinatário para configurar a criptografia do Vault antes. Uma conta sem identidade criptografada ainda não pode ser convidada.
- Remova arquivos que não devem estar no Espaço compartilhado antes de conceder acesso.
- Entenda que revogar não apaga cópias já baixadas pelo membro.

## Etapas: convide um membro

1. Abra **Vault**, desbloqueie-o e selecione o Espaço desejado.
2. Selecione **Membros** acima da lista de arquivos criptografados.
3. Confira a lista de membros existentes e o nome do Espaço no título do diálogo.
4. Digite o email completo da conta do destinatário no dosya.
5. Confirme o endereço com o destinatário fora do dosya, pois o acesso atual usa confiança no primeiro uso.
6. Selecione **Convidar** e aguarde a atualização da lista de membros.
7. Peça ao destinatário para desbloquear o Vault e procurar o Espaço em **Compartilhados comigo**.

<figure class="help-screenshot"><a href="/screenshots/vault-members-2026-10-12.webp"><img src="/screenshots/vault-members-2026-10-12.webp" alt="Diálogo de membros do Vault do dosya para o Espaço criptografado Board records, com membros atuais, orientação de confiança no primeiro uso e campo de convite." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira o nome do Espaço e os membros atuais antes de convidar. As pessoas mostradas são contas representativas isoladas. Confirme um contato real fora do dosya antes de confiar na primeira chave. <a href="/screenshots/vault-members-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: revogue o acesso de um membro

1. Abra o Espaço e selecione **Membros**.
2. Encontre pelo email exato o membro cujo acesso deve terminar.
3. Selecione o controle de revogação desse membro.
4. Leia a confirmação. Revogar renova as chaves do Espaço para impedir que o membro leia conteúdo futuro. Cópias já baixadas continuam com ele.
5. Selecione **Revogar** e mantenha o Vault aberto até a renovação das chaves terminar.
6. Reabra **Membros** e confirme que o email saiu da lista.

<figure class="help-screenshot"><a href="/screenshots/vault-revoke-access-2026-10-12.webp"><img src="/screenshots/vault-revoke-access-2026-10-12.webp" alt="Confirmação de revogação do Vault do dosya avisando que as chaves do Espaço serão renovadas, mas arquivos já baixados ficam com o antigo membro." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A revogação protege conteúdo futuro do Espaço renovando as chaves. Não pode recuperar nem apagar um arquivo que a pessoa já baixou. <a href="/screenshots/vault-revoke-access-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um usuário convidado vê o Espaço criptografado em **Compartilhados comigo** após desbloquear o Vault. Após a conclusão da revogação e da renovação das chaves, o usuário removido não pode ler conteúdo futuro desse Espaço. Seu email deixa de aparecer na lista de membros.

## Limites e confiança

- Ser membro de um Espaço do Vault é separado de ser membro de um espaço de trabalho comum e de ter links de compartilhamento comuns.
- A proteção automática de transparência de chaves ainda não existe na interface atual. Confirme um novo contato por outro canal.
- O destinatário já precisa ter uma identidade do Vault.
- Revogar não remove cópias locais já baixadas ou salvas de outra forma pelo antigo membro.
- Renovar as chaves de um Espaço grande pode demorar. Não feche a sessão nem presuma a conclusão antes da confirmação na interface.

## Solução de problemas

**O convite diz que o usuário não configurou a criptografia.** Peça ao destinatário para abrir o Vault, criar sua identidade de criptografia e salvar a chave de recuperação. Tente de novo depois que terminar.

**O email errado foi convidado.** Revogue logo o acesso desse membro, aguarde a renovação das chaves terminar e convide o endereço verificado.

**O destinatário não encontra o Espaço.** Confirme o email exato da conta, peça que desbloqueie o Vault e confira **Compartilhados comigo**. Depois atualize a sessão atual.

**Os membros não carregam.** Mantenha o Vault desbloqueado, confira o Espaço ativo e tente de novo após conferir a conexão. Não crie um Espaço duplicado para contornar o problema.

**A revogação parece parada.** Deixe o Vault aberto enquanto as chaves do Espaço são renovadas. Se falhar, guarde o erro visível e o nome do Espaço para o suporte privado. Nunca inclua a senha do Vault nem a chave de recuperação.

## Guias relacionados

- [Entenda o Vault do dosya](/files/vault-overview)
- [Configure e desbloqueie o Vault do dosya](/files/vault-setup)
- [Envie e baixe arquivos criptografados do Vault](/files/vault-files)
- [Resolva problemas de desbloqueio do Vault](/troubleshooting/vault-unlock)
