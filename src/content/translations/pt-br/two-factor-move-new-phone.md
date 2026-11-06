---
{
  "articleId": "hc-two-factor-move-new-phone",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mudar a 2FA para um novo celular",
  "summary": "Mude a verificação por app de autenticação do dosya para outro celular sem perder acesso: preserve as opções de recuperação e desative e reative o método com segurança.",
  "category": "account",
  "articleSlug": "two-factor-move-new-phone",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/disable.ts e apps/api/src/pages/api/me/2fa/verify-totp.ts. Não foram feitas mudanças na verificação em duas etapas em produção.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "mudar a verificação em duas etapas para novo celular",
    "operações de verificação em duas etapas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "87828d2a15950116c7e019f8a2f8149e26c488e067e82aa8bf5956cc93288f20"
}
---
A interface web atual não tem botão direto para “mudar de celular”. É preciso desativar a verificação em duas etapas e reativar **App de autenticação**, substituindo o segredo e os códigos de recuperação. Mantenha o celular antigo, a sessão atual e um código de recuperação não usado até concluir a nova configuração.

<figure class="help-screenshot"><a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp" alt="Mapa da 2FA no novo celular: Disable, Current password, novo QR, Verify and enable e novos códigos de recuperação." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A mudança apaga deliberadamente o segredo e os códigos antigos antes de configurar o celular substituto e testar um login separado. <a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Entre em um navegador confiável e confirme que sabe a senha da conta. Contas só com OAuth precisam usar **Definir senha** antes, pois desativar a verificação em duas etapas exige senha.
2. Guarde um código de recuperação não usado fora da internet. Ainda não apague o celular antigo.
3. Em **Perfil → Senha e 2FA**, selecione **Desativar**, digite a **Senha atual** e escolha **Desativar 2FA**. Credenciais erradas retornam **Incorrect password**.
4. Entenda a transição: desativar apaga os segredos ativo e pendente do app de autenticação e exclui todos os códigos de recuperação existentes. A conta fica temporariamente sem segundo fator.
5. Selecione **Ativar app de autenticação**, leia o novo código QR no celular substituto, digite um código novo de seis dígitos e escolha **Verificar e ativar**.
6. Salve o novo conjunto de 10 códigos. Confirme o selo **App de autenticação** antes de sair ou apagar o dispositivo antigo.
7. Teste um login separado com o novo celular. A verificação em duas etapas expira após 5 minutos e permite 5 tentativas. Falhas repetidas exigem iniciar o login novamente.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Tela de senha e verificação em duas etapas do dosya com Authenticator em Not enabled e controle verde Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>A captura de tela mostra a linha do app de autenticação desativado e o controle para configurá-lo abaixo do cartão Password. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Desativar e reativar gera avisos de segurança obrigatórios. Se alguma dessas ações não foi sua, mude a senha e revise as sessões imediatamente.

## Resultado esperado

Só os códigos gerados pelo app de autenticação com o segredo do celular substituto são aceitos. O segredo anterior e todos os códigos de recuperação antigos ficam inválidos. Os dez novos códigos permitem recuperar o acesso em logins futuros, uma vez cada.

## Guias relacionados

- [Configurar a verificação em duas etapas](/account/two-factor)
- [Usar a recuperação da verificação em duas etapas](/account/two-factor-recovery)
