---
{
  "articleId": "hc-vault-verify-recovery-key",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira uma chave de recuperação do Vault",
  "summary": "Teste a chave de recuperação pelo desbloqueio real do Vault no celular, identifique a mensagem exata de falha e preserve a única cópia de recuperação offline.",
  "category": "files",
  "articleSlug": "vault-verify-recovery-key",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/mobile/src/vault/ui/onboarding/RecoveryKeyStep.tsx, apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, packages/e2ee-client/src/session.ts e packages/e2ee-core/src/keys.ts. O comportamento em produção não foi testado nesta atualização da documentação. Verificação restrita em 2026-10-23: a referência removida a RecoveryKeyCard foi substituída pelo atual onboarding/RecoveryKeyStep.tsx. Confirmado que UnlockCard.tsx controla alternância para recuperação, campo e envio, limpando o valor antes de toda tentativa assíncrona. RecoveryKeyStep.tsx mostra a chave uma vez e a limpa em Finish setup. Instruções existentes da tarefa sem alterações. Data da revisão completa original mantida. Nenhum teste de recuperação em produção.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "conferir chave de recuperação do Vault",
    "recuperação e diagnóstico do Vault",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5028d36de1848d9739be34a5419f21bc95a46a2f9bc943cf10251458b1e109f"
}
---
O dosya não tem um verificador separado de chave de recuperação. O método de verificação disponível é desbloquear a identidade existente do Vault com a chave salva. O sucesso comprova que a chave abre a mesma identidade criptografada dos seus Espaços. Não renova a chave nem valida uma cópia impressa que você não digitou.

<figure class="help-screenshot"><a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp"><img src="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp" alt="Fluxo para conferir a chave de recuperação usando Usar chave de recuperação e Desbloquear com chave no celular." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira com a identidade existente da conta, preservando o registro original de recuperação offline. <a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Preserve a chave de recuperação offline de referência. Faça uma cópia temporária para digitar. Não mova nem destrua a única cópia durante a verificação.
- Confirme que a conta conectada criou essa chave de recuperação. Uma chave correta de outra conta no dosya falhará na autenticação.
- O segredo de recuperação gerado tem 32 bytes aleatórios, exibidos como 64 caracteres hexadecimais minúsculos. O analisador no celular aceita espaços, quebras de linha e hífens em volta desse valor.
- Conecte-se à rede para o app buscar o conjunto de chaves criptografadas da conta. O desbloqueio por recuperação não envia a chave de recuperação ao dosya nem chama o endpoint OPRF da senha do Vault.

## Etapas

1. Se o Vault estiver aberto, toque em **Bloquear**. Isso limpa a sessão ativa e o cache descriptografado do Vault sem mudar dados na nuvem nem o encapsulamento de recuperação armazenado.
2. Em **Desbloqueie seu Vault**, toque em **Usar chave de recuperação**.
3. Cole a cópia temporária em **Chave de recuperação**. Compare visualmente seus primeiros e últimos grupos com o original offline.
4. Toque em **Desbloquear com chave**. O campo é limpo assim que enviado, quer a tentativa funcione ou falhe.
5. Confirme que aparecem as entradas esperadas de **Meus Espaços** e **Compartilhado**. Abra um Espaço e uma pasta conhecidos para comprovar que a identidade recuperada usa as concessões de acesso existentes.
6. Bloqueie o Vault de novo, remova a cópia temporária da área de transferência ou nota e preserve o original offline protegido.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Tela de desbloqueio por recuperação do Vault do dosya com campo da chave de recuperação e ação de envio." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O desbloqueio por recuperação bem-sucedido restaura a mesma identidade na memória para esta sessão. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O Vault desbloqueia e o conteúdo do Espaço conhecido é descriptografado com a identidade existente. A verificação não muda a senha do Vault, o encapsulamento de recuperação, chaves públicas, participação, arquivos nem plano. A chave de recuperação continua sendo a única alternativa se você perder depois a senha do Vault.

## Solução de problemas

**Você vê “Essa chave de recuperação não desbloqueou seu Vault.”** Confira a conta e os 64 caracteres hexadecimais. Espaços e hífens são removidos automaticamente. Um dígito ausente, caractere não hexadecimal, chave de outra conta ou encapsulamento armazenado alterado impede a autenticação.

**Você vê “Não foi possível verificar o status da criptografia”**. A busca pelo conjunto de chaves da conta falhou antes da verificação. Restaure a conexão e toque em **Repetir**. Não escolha a configuração enquanto o status da identidade for desconhecido.

**Desbloqueou, mas falta um Espaço.** A chave de recuperação restaura a identidade da conta, não uma participação revogada. Atualize a lista de Espaços. Se o Espaço foi compartilhado, peça a um membro atual para conferir o acesso.

**Você fechou “Salve sua chave” na configuração sem guardá-la.** O cartão de configuração mostra esse valor gerado uma vez. Depois o armazenamento do celular o esquece. O dosya não pode revelá-lo nem reconstruí-lo mais tarde. Guarde a senha do Vault com segurança. Se perder os dois segredos, a identidade criptografada e seus dados serão irrecuperáveis.

**Você esperava que a recuperação definisse uma senha do Vault nova.** O fluxo atual no celular só desbloqueia uma sessão com a chave derivada da recuperação. Não encapsula a identidade de novo nem substitui a senha do Vault antiga.

## Guias relacionados

- [Recupere o Vault](/files/vault-recovery)
- [Resolva problemas de desbloqueio do Vault](/troubleshooting/vault-unlock)
