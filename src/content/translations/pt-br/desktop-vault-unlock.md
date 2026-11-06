---
{
  "articleId": "hc-desktop-vault-unlock",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desbloqueie o Vault no app para computador",
  "summary": "Desbloqueie o Vault com a senha do Vault ou a chave de recuperação de 32 bytes, entenda o uso local das chaves e evite a opção irreversível de destruir e recomeçar no computador.",
  "category": "desktop",
  "articleSlug": "desktop-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente com apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-client/src/session.ts e apps/api/src/pages/api/e2ee/oprf-evaluate.ts. O comportamento em produção não foi testado e nenhuma ação foi feita em produção.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "desbloquear Vault no computador",
    "Vault no app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "06d4ab08bd6c5440302a3328230ed4b9a07d53c38e4af91c2d3b39e09361a874"
}
---
Desbloquear reconstrói a sessão de criptografia neste computador. O dosya nunca recebe a senha do Vault em si: o cliente aplica cegamento para uma troca OPRF verificada, usa Argon2id localmente e desencapsula as chaves privadas da identidade só na memória.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp" alt="Fluxo de desbloqueio do Vault no computador com modos de senha e chave de recuperação e navegador de espaços criptografados desbloqueado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use a senha do Vault ou a chave de recuperação de exibição única salva durante a configuração. <a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Entre na conta correta do dosya e mantenha a conexão com a internet para o registro da identidade e a troca de fortalecimento da senha do Vault.
- Use a senha do Vault, que não é necessariamente a senha da conta. A senha da conta só é pedida em **Destruir o Vault e recomeçar**.
- Se não tiver a senha do Vault, encontre a chave de recuperação de 32 bytes mostrada uma vez na configuração como 64 caracteres hexadecimais. Espaços, traços e quebras de linha adicionados ao guardá-la são ignorados.

## Etapas

1. Abra o **Vault** na barra lateral do computador. Aguarde o cliente conferir se a conta já tem identidade criptografada.
2. Em **Desbloquear Vault**, preencha **Sua senha do Vault** e clique em **Destravar**. O controle mostra **Desbloqueando…** durante a derivação local de chaves.
3. Para recuperar, selecione **Usar chave de recuperação**, cole o valor em **Chave de recuperação** e clique em **Destravar**. Selecione **Usar senha do Vault** para voltar.
4. Quando o navegador do Vault aparecer, confira se o cabeçalho mostra **Criptografia ponta a ponta** e se os Espaços começam a carregar.
5. Selecione **Bloquear** ao sair do computador. Bloquear remove da memória do app a sessão ativa, o Espaço aberto, as entradas de pastas e a lista de membros.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão de segurança do Vault com material de identidade criptografado armazenado remotamente e chaves abertas no aparelho local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O serviço armazena material de identidade encapsulado. As chaves privadas desbloqueadas ficam no mecanismo de criptografia do app para computador. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Erros e prazo para tentar de novo

- **Não foi possível verificar a criptografia** mantém desconhecido o estado da identidade e oferece **Repetir**. Nunca escolha configurar como alternativa. Substituir chaves reais da identidade deixaria os dados criptografados existentes sem acesso.
- Uma senha do Vault incorreta gera **Senha incorreta do Vault ou identidade não encontrada.** Um valor de recuperação incorreto gera **Essa chave de recuperação não desbloqueou seu Vault.** Essas mensagens não revelam detalhes criptográficos internos de propósito.
- **O desbloqueio com chave de recuperação ainda não está disponível nesta versão. Tente novamente após a próxima atualização.** Atualize o app para computador antes de tentar recuperar de novo.
- O endpoint OPRF autenticado usa um limite por instância isolada do worker, com janela móvel de 10 avaliações por conta em 3.600 segundos. O contador não é distribuído globalmente. Se uma requisição retornar **Too many requests**, pare de adivinhar e siga os prazos de **Retry-After** ou **X-RateLimit-Reset**, ou use a chave de recuperação salva.

## Redefina só em último caso

Use **Destruir o Vault e recomeçar** só se perdeu permanentemente os dois métodos de desbloqueio. A caixa de diálogo exige a **Senha da conta** do dosya e a confirmação **Entendo que não será possível recuperar meus arquivos criptografados depois disso.** Uma conta com app de autenticação para verificação em duas etapas também precisa de **Código 2FA**. O campo aceita até 10 caracteres sem espaços, embora o texto de exemplo diga **Código de 6 dígitos**. A verificação em duas etapas por e-mail não conclui essa reautenticação numa requisição e retorna **Destroying a vault is not available on accounts using email codes for two-factor authentication. Switch to an authenticator app in your security settings, then try again.**

Clicar em **Destruir meu Vault** exclui a identidade do Vault desta conta, as concessões de acesso seladas e as linhas de participação. Mantém intactos, de propósito, os estados atuais dos espaços de trabalho, índices de pastas, manifestos, blocos criptografados e histórico de participação para preservar os dados dos membros restantes de um Espaço compartilhado. Os dados criptografados antigos ficam permanentemente ilegíveis para esta conta. Reconfigurar cria chaves sem relação com as anteriores e não restaura o acesso antigo.

## Resultado esperado

Uma senha do Vault ou chave de recuperação válida desbloqueia a sessão e mostra só os Espaços cujas chaves a conta consegue abrir. Tentativas sem sucesso mantêm o Vault bloqueado. Destruir a identidade é o único caminho irreversível descrito aqui e nunca deve ser usado como solução rotineira de problemas.

## Guias relacionados

- [Entenda o Vault](/files/vault-overview)
- [Recupere o Vault](/files/vault-recovery)
