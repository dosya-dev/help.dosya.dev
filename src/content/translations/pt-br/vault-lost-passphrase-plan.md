---
{
  "articleId": "hc-vault-lost-passphrase-plan",
  "locale": "pt-br",
  "revision": 3,
  "title": "Prepare-se para o caso de perder a senha do Vault",
  "summary": "Recupere um Vault com a chave de recuperação exibida uma vez, reconheça os erros exatos de desbloqueio e só destrua a identidade se aceitar perder para sempre a capacidade de ler os dados.",
  "category": "files",
  "articleSlug": "vault-lost-passphrase-plan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts e packages/e2ee-client/src/file.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "plano para perda da senha do Vault",
    "recuperação e diagnóstico do Vault",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebba2e723bff2bcd64ba38c30c161af1b08b485ec3c75b28e53cce4b7abafc3f"
}
---
O dosya não pode revelar nem redefinir a senha do Vault. A chave de recuperação exibida uma vez na configuração é a alternativa prevista no app. Espaços e hífens numa chave colada são ignorados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas adaptado ao tema: usar a chave de recuperação, desbloquear, conferir um Espaço e reservar a destruição e recriação como último recurso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O plano separa o acesso recuperável da destruição irreversível da identidade. <a class="workflow-map-full" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No cartão **Desbloquear Vault**, escolha **Usar chave de recuperação**. Não crie uma identidade nova enquanto ainda precisar dos arquivos criptografados existentes.
2. Cole a chave de recuperação em **Chave de recuperação**. Ela pode conter espaços ou hífens. A normalização remove esses caracteres sem mudar maiúsculas e minúsculas.
3. Escolha **Destravar** e aguarde a tela do Vault. Uma chave errada informa `That recovery key did not unlock your Vault.` Uma compilação sem suporte à recuperação informa que o desbloqueio por recuperação não está disponível nessa versão.
4. Abra cada Espaço importante e baixe um arquivo conhecido. Desbloquear é uma evidência mais fraca que descriptografar conteúdo real.
5. Guarde o material de acesso recuperado offline. A chave de recuperação do diálogo de configuração é mostrada uma vez e nunca fica salva no armazenamento web.
6. Se não houver recuperação possível, use **Destruir o Vault e recomeçar** só para remover para sempre sua identidade, concessões de acesso e participações em Espaços.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Tela de recuperação do Vault com campo da chave de recuperação, Unlock, Use passphrase e Destroy vault and start over." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O modo de chave de recuperação é o caminho com suporte quando não puder usar a senha do Vault. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Quem perde acesso.** A destruição remove só a identidade e o acesso do solicitante. Outros membros mantêm suas identidades e acesso aos dados de Espaços compartilhados. Num Espaço sem membros restantes, ninguém mais pode abri-lo.

**Confirmação de último recurso.** Destruir a identidade exige a senha da conta no dosya e a caixa de seleção `I understand my encrypted files cannot be recovered after this.` Uma conta com verificação em duas etapas por app de autenticação também deve fornecer um código atual. Uma conta com essa verificação por código de email não pode concluir a operação. Troque para um app de autenticação nas configurações de segurança antes de tentar de novo. Não há como desfazer, e o suporte não pode reconstruir as chaves da identidade destruída.

## Resultado esperado

Uma chave de recuperação válida restaura o acesso à descriptografia e permite baixar arquivos conhecidos. Se nenhuma credencial restar, você toma uma decisão explícita e irreversível, sem confundir uma nova configuração do Vault com recuperação.

## Guias relacionados

- [Siga o guia completo de recuperação do Vault](/files/vault-recovery)
- [Interprete falhas de desbloqueio do Vault](/troubleshooting/vault-unlock)
