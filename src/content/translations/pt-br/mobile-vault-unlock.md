---
{
  "articleId": "hc-mobile-vault-unlock",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desbloquear o Vault no celular",
  "summary": "Desbloqueie o Vault no celular com a senha do Vault ou a chave de recuperação, entenda o bloqueio após cinco minutos em segundo plano e resolva os erros exatos.",
  "category": "files",
  "articleSlug": "mobile-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, apps/mobile/src/vault/backend.ts e apps/api/src/pages/api/e2ee/oprf-evaluate.ts. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "desbloquear Vault no celular",
    "Vault no app para celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "66186b1984c002ace54e91734aa0b909d15ccab8ad28bae8bad773baab57a360"
}
---
O Vault é desbloqueado localmente em cada celular. A senha do Vault tem sua proteção reforçada e serve para abrir sua identidade criptografada. O dosya não recebe essa senha nem guarda uma substituta. Você deve estar na conta dona da identidade do Vault. O app não faz uma verificação separada de plano ou função no espaço de trabalho para desbloquear.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp" alt="Cartão de desbloqueio do Vault no celular com o campo Passphrase, o botão Unlock e o controle Use recovery key." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O desbloqueio do Vault aceita um segredo por vez e limpa o campo após cada tentativa. <a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Atualize para uma versão lançada do app dosya para celular com o ambiente nativo do Vault. O Expo Go não tem o módulo criptográfico nativo necessário.
- Confirme a conta dosya em uso. A identidade do Vault e a participação em Espaços pertencem à conta, não só ao espaço de trabalho de armazenamento selecionado.
- Tenha a senha exata do Vault ou a chave de recuperação hexadecimal de 64 caracteres minúsculos criada na configuração. Espaços, quebras de linha e hífens na chave colada são ignorados.
- Mantenha a conexão para desbloquear. A senha do Vault exige o conjunto de chaves armazenado, a chave pública OPRF e um processamento OPRF autenticado. A chave de recuperação busca o conjunto armazenado, mas dispensa a requisição OPRF.

## Etapas

1. Abra a aba **Vault**. Aguarde o app conferir se a conta atual tem uma identidade do Vault.
2. Em **Desbloqueie seu Vault**, digite o valor em **Senha do Vault** e toque em **Destravar**. O botão fica indisponível com o campo vazio ou durante uma tentativa.
3. Se não tiver a senha do Vault, toque em **Usar chave de recuperação**, cole a chave salva em **Chave de recuperação** e escolha **Desbloquear com chave**. Toque em **Usar sua senha do Vault** para voltar à senha.
4. Após desbloquear, confirme que aparece **Meus Espaços**. Espaços compartilhados por outras pessoas ficam separados em **Compartilhado**.
5. Para bloquear manualmente, use a linha **Bloquear** na tela do Vault. O app também bloqueia o Vault após cinco minutos em segundo plano. Ao voltar, será preciso desbloquear localmente de novo.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão geral do Vault do dosya desbloqueado com My Spaces, Shared with me, New Space e Lock." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A sessão desbloqueada mostra as listas de Espaços e a ação Lock para bloquear. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O celular mantém a identidade descriptografada só na sessão ativa do Vault e pode abrir os Espaços atribuídos à conta. Desbloquear não exporta arquivos em texto em claro nem altera espaços de trabalho, membros, planos ou objetos na nuvem.

## Solução de problemas

**Aparece “Não foi possível verificar o status da criptografia”**. A consulta da identidade falhou. Confira a conexão e toque em **Repetir**. Não inicie a configuração, pois uma consulta indisponível não prova que a conta não tem Vault.

**Aparece “Não foi possível desbloquear. Verifique a senha e tente novamente.”** Digite a senha original do Vault de novo. O campo foi limpo logo após o toque anterior. O processamento da senha permite 10 tentativas por usuário por hora em cada instância isolada atual da API. O contador não é compartilhado globalmente. O app apresenta a mesma frase genérica para todas as falhas, inclusive HTTP 429, e não exibe `Retry-After` nem o horário de reinício do limite. Pare de repetir tentativas e tente mais tarde, sem esperar uma contagem regressiva no app.

**Aparece “Essa chave de recuperação não desbloqueou seu Vault.”** Confira se a chave é desta conta e se todos os caracteres hexadecimais foram copiados. Espaços e hífens de formatação não causam problema. Caracteres ausentes ou alterados não podem ser recuperados.

**O app bloqueia durante a leitura ou o download.** Cinco minutos em segundo plano encerram a sessão do Vault, interrompem downloads ativos, limpam as linhas de transferência e apagam o cache descriptografado. Desbloqueie e reabra o arquivo. A cópia criptografada na nuvem permanece intacta.

## Guias relacionados

- [Configurar o Vault](/files/vault-setup)
- [Gerenciar membros do Vault](/files/vault-member-access)
