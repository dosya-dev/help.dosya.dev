---
{
  "articleId": "hc-vault-unlock-troubleshooting",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas para desbloquear o Vault",
  "summary": "Identifique erros de status de criptografia, senha do Vault e chave de recuperação sem expor segredos ou destruir o Vault criptografado por engano.",
  "category": "troubleshooting",
  "articleSlug": "vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisados em 2026-10-12 no app web e estado local atuais: nova tentativa de status da identidade, falha genérica de senha do Vault, falha de chave de recuperação e proteções da redefinição destrutiva. A captura de tela não contém segredo real. Verificação pontual em 2026-10-23: confirmadas exclusão de identidade/concessões de acesso/participação só do solicitante e preservação de dados compartilhados em apps/api/src/pages/api/e2ee/user-keys.ts e user-keys.delete.unit.test.ts. Corrigido o alcance da perda irreversível de acesso. Confirmadas reautenticação por senha da conta/TOTP e recusa explícita da verificação em duas etapas por código de e-mail. Data original da revisão integral mantida. Nenhuma ação no Vault em produção.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Vault não desbloqueia",
    "senha do Vault incorreta",
    "chave de recuperação recusada",
    "erro no status da criptografia",
    "problemas no Vault",
    "aviso de destruição do Vault"
  ],
  "sourceRevision": 2,
  "sourceHash": "1b55c18384e87f6f99519802c3f64d35a8d178948c41e7bc8870c96dd56cc133"
}
---
O erro ao desbloquear o Vault costuma ocorrer em uma de três etapas: o dosya não consegue conferir se existe identidade criptografada, a senha do Vault é recusada ou a chave de recuperação é recusada. Identifique a etapa antes de alterar algo.

## Antes de começar

- Mantenha aberto um dispositivo confiável com sessão do Vault já desbloqueada.
- Não envie senha do Vault ou chave de recuperação ao suporte nem cole em outra página além do formulário de desbloqueio do Vault.
- Confira layout do teclado, Caps Lock e seleção do gerenciador de senhas.
- Considere **Destruir o Vault e recomeçar** uma perda permanente de dados.
- Se houver dúvida sobre status do serviço ou conexão, resolva antes de testar segredos repetidamente.

## Etapas para identificar e corrigir o erro

1. Abra **Vault** e leia o título do cartão e o erro exatos.
2. Se mostrar **Não foi possível verificar a criptografia**, confira a conexão e selecione **Repetir**. Não crie outra identidade: o app ainda não determinou se a existente está presente.
3. Se mostrar **Desbloquear Vault**, informe a senha específica do Vault. A senha da conta do dosya é outra credencial.
4. Se a senha for recusada, confira layout do teclado e preenchimento automático e digite-a manualmente uma vez. O app mostra uma falha genérica de propósito, sem revelar detalhes da identidade criptografada.
5. Se não tiver a senha, selecione **Usar chave de recuperação** e cole a chave completa salva na configuração. Espaços e traços são ignorados.
6. Após desbloquear com a chave de recuperação, abra ou baixe um arquivo conhecido para confirmar que abriu a identidade criptografada correta.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Modo de desbloqueio do Vault do dosya por chave de recuperação: campo da chave, ação de desbloquear e opção destrutiva de recomeçar separada abaixo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use o modo de chave de recuperação só com a chave salva na configuração. Recomeçar é destrutivo e não recupera arquivos criptografados. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A senha do Vault ou chave de recuperação correta abre os Espaços criptografados existentes. Uma nova tentativa bem-sucedida de verificar o status de criptografia mostra a tela correta de configuração ou desbloqueio, sem substituir a identidade existente.

## Limites e ações irreversíveis

- O dosya não pode redefinir a senha do Vault nem reconstruir uma chave de recuperação perdida.
- Redefinir a senha da conta não descriptografa dados do Vault.
- Se a versão instalada informar que o desbloqueio por chave de recuperação está indisponível, atualize para a versão atual e tente de novo. Não destrua o Vault para contornar problema de versão do cliente.
- Destruir sua identidade do Vault remove permanentemente seu acesso por ela, suas concessões de acesso e sua participação nos Espaços. Não destrói as identidades dos outros membros nem o acesso deles aos dados de Espaços compartilhados. Sem membro restante, ninguém pode abrir o Espaço.
- A redefinição destrutiva exige senha da conta, confirmação e código atual do app de autenticação quando esse método de verificação em duas etapas está ativo. Código por e-mail não conclui a operação. Mude para um app de autenticação antes de usá-la. Essas verificações autorizam a destruição, mas não descriptografam dados antigos.

## Resolva mensagens específicas

**Não foi possível verificar a criptografia**. A mensagem se refere à verificação do status da identidade ou à conexão e não prova que a identidade não existe. Selecione **Repetir** após restabelecer a conexão.

**Senha incorreta do Vault ou identidade não encontrada.** Confira a senha específica do Vault, o layout do teclado e a conta. Se continuar sem a senha, use a chave de recuperação.

**Essa chave de recuperação não desbloqueou seu Vault.** Copie-a de novo do registro seguro original. Remova espaços ao redor e confira o início e o fim. Verifique se pertence à identidade do Vault desta conta.

**Recovery key unlock is not available in this version yet.** Atualize ou recarregue o cliente atual e tente depois. Preserve os dados criptografados. Não use a redefinição destrutiva só porque esse caminho do cliente está indisponível.

**Você ainda tem outro dispositivo desbloqueado.** Mantenha-o conectado e baixe arquivos essenciais antes de qualquer ação destrutiva.

**As duas credenciais foram perdidas.** Procure no histórico do gerenciador de senhas, registros offline e dispositivos confiáveis. Se nenhuma restar, o suporte não pode contornar a criptografia. Recomece só se puder abandonar todos os arquivos criptografados antigos.

## Guias relacionados

- [Recupere o acesso ao Vault do dosya](/files/vault-recovery)
- [Configure e desbloqueie o Vault do dosya](/files/vault-setup)
- [Entenda o Vault do dosya](/files/vault-overview)
- [Recupere o acesso à verificação em duas etapas da conta](/account/two-factor-recovery)
