---
{
  "articleId": "hc-two-factor-reenroll-after-recovery",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reconfigurar a verificação em duas etapas após a recuperação",
  "summary": "Reconfigure o app de autenticação do dosya após entrar com um código de recuperação. Troque o segredo antigo e confira os novos códigos antes de encerrar a sessão com segurança.",
  "category": "account",
  "articleSlug": "two-factor-reenroll-after-recovery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/login-2fa.tsx, apps/api/src/pages/api/auth/2fa/verify.ts, apps/api/src/pages/api/me/2fa/disable.ts e apps/api/src/pages/api/me/2fa/verify-totp.ts. Não foram feitas alterações de 2FA em produção.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "reconfigurar verificação em duas etapas após recuperação",
    "operações de verificação em duas etapas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c361c472c480214b0e843d4d510ba364b6d385c0d56a372a406d0e7363b03971"
}
---
Um código de recuperação permite entrar uma vez. Ele não desativa a verificação em duas etapas nem restaura o segredo perdido. Use a sessão confiável resultante para trocar o fator antes que ela termine.

<figure class="help-screenshot"><a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp" alt="Mapa de reconfiguração após recuperação: código de uso único, Disable 2FA, novo segredo do app de autenticação e novos códigos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A sessão recuperada serve para destruir o fator perdido, concluir Verify and enable e guardar o novo conjunto de códigos. <a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Entre com e-mail e senha, selecione **Usar um código de recuperação**, digite um código no formato XXXX-XXXX e escolha **Usar código de recuperação**. Espaços e hífens são normalizados, mas um código aceito é marcado como usado de forma atômica.
2. O desafio de login dura 5 minutos e permite 5 tentativas. Os erros mostram a contagem regressiva **Invalid code. N attempts remaining.** Ao atingir o limite, aparece **Too many attempts. Please log in again.**
3. Abra **Perfil → Senha e 2FA**. Confirme que sabe a senha atual. Uma conta que usa apenas OAuth precisa definir uma senha antes de desativar a verificação em duas etapas.
4. Selecione **Desativar**, informe a senha e conclua em **Desativar 2FA**. Isso destrói o segredo antigo do app de autenticação e todos os códigos de recuperação antigos restantes.
5. Escolha **Ativar app de autenticação** imediatamente, escaneie o novo código QR, digite os seis dígitos e selecione **Verificar e ativar**.
6. Guarde os dez novos códigos de recuperação exibidos e confira o indicador **App de autenticação**.
7. Revise as sessões se perdeu o fator por roubo ou comprometimento da conta.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Configurações de senha e verificação em duas etapas com Password and 2FA destacado na barra lateral e Enable authenticator visível." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>A linha Authenticator visível mostra Not enabled e oferece o botão para iniciar outra configuração. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Há um breve intervalo entre a desativação e a conclusão da configuração em que a conta fica sem segundo fator. Mantenha o navegador autenticado em um ambiente privado e conclua a troca sem deixá-lo sem supervisão.

## Resultado esperado

O código de recuperação usado para entrar não pode ser reutilizado. O segredo perdido do app de autenticação não funciona mais, e o novo app fornece códigos TOTP válidos. Só o novo conjunto de códigos de recuperação permanece disponível.

## Guias relacionados

- [Configurar a verificação em duas etapas](/account/two-factor)
- [Usar a recuperação da verificação em duas etapas](/account/two-factor-recovery)
