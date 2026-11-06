---
{
  "articleId": "hc-two-factor-confirm-enrollment",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confirmar a configuração da 2FA",
  "summary": "Confirme o app de autenticação no dosya com um código novo de seis dígitos, entenda a janela de tempo aceita e guarde os códigos de recuperação com segurança fora da internet.",
  "category": "account",
  "articleSlug": "two-factor-confirm-enrollment",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/verify-totp.ts, apps/api/src/lib/totp.ts e apps/api/src/lib/totp-consume.ts. Não foram feitas mudanças na verificação em duas etapas em produção. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Foram qualificados a propagação do cache e o vínculo de credenciais preservadas, quando aplicável. As instruções de revogação web e contato sem login foram alinhadas. A janela TOTP de três intervalos foi distinguida da tolerância de diferença no relógio. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "confirmar configuração da verificação em duas etapas",
    "operações de verificação em duas etapas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "824b8b7138fdc5ba808cecc28a294a483e13898be71d834991fe015e7258e12c"
}
---
Abrir **Ativar app de autenticação** cria um segredo pendente. A verificação por app de autenticação só fica ativa quando o dosya aceita um código de seis dígitos. O segredo passa a ser ativo e os códigos de recuperação são criados em um único lote no banco de dados.

<figure class="help-screenshot"><a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp" alt="Mapa do app de autenticação: Enable authenticator, leitura do QR, Verify and enable e dez códigos de recuperação." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A configuração só fica ativa após aceitar um TOTP novo de seis dígitos e exibir a tela Recovery codes. <a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Senha e 2FA → Ativar app de autenticação**.
2. Leia o código QR ou digite o segredo exibido no app de autenticação. A configuração usa o emissor **dosya.dev**, seis dígitos, SHA-1 e período de 30 segundos.
3. Se o código atual estiver prestes a mudar, aguarde um novo. Digite os seis dígitos e escolha **Verificar e ativar**.
4. O dosya aceita o intervalo atual de 30 segundos e um intervalo adjacente, anterior ou posterior. Os três abrangem 90 segundos. Isso não permite uma diferença de 90 segundos no relógio. Um valor inválido retorna **Invalid code. Check your authenticator app and try again.**
5. Se a configuração não começou ou o segredo pendente não existe, a resposta é **No TOTP secret found. Start setup first.**
6. Após o sucesso, salve os 10 códigos de recuperação com **Copiar tudo** ou **Baixar** e escolha **Fechar**.
7. Volte à linha de configurações e confira o selo **App de autenticação** e **Códigos restantes: 10 de 10**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Página de senha e verificação em duas etapas com Password and 2FA selecionado, Authenticator em Not enabled e botão Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>As configurações na imagem mostram o método por app de autenticação ainda desativado e o controle que inicia a configuração. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O intervalo do código de configuração é registrado como usado. Por isso, o mesmo valor do app de autenticação não pode concluir um login imediatamente. Fechar a janela antes da verificação não muda a verificação em duas etapas.

## Resultado esperado

O segredo pendente criptografado passa a ser o segredo ativo do app de autenticação. O método vira TOTP, e dez hashes de códigos de recuperação de uso único substituem qualquer conjunto anterior. Um aviso de segurança obrigatório registra a ativação da verificação por app de autenticação.

## Guias relacionados

- [Configurar a verificação em duas etapas](/account/two-factor)
- [Usar a recuperação da verificação em duas etapas](/account/two-factor-recovery)
