---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ativar o bloqueio biométrico do app",
  "summary": "Proteja o app para celular conectado com uma biometria já registrada no aparelho. Teste ao voltar do segundo plano e recupere o acesso com segurança se a biometria ficar indisponível.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com o código local de apps/mobile/app/security.tsx, apps/mobile/src/auth/biometric.ts, apps/mobile/src/auth/BiometricGate.tsx, apps/mobile/src/auth/purge.ts e seus testes Jest específicos. A solicitação biométrica e a alternativa do sistema não foram testadas em aparelho físico ou serviço de produção.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "bloqueio biométrico do dosya",
    "app de armazenamento na nuvem com Face ID",
    "bloqueio do app com impressão digital no Android",
    "segurança da conta no celular",
    "desbloquear dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "1674ebc8d5784b7d71cb6711bf51fa759eca64c013bd17160c64d4f2cc5bda22"
}
---
**Desbloquear com biometria** protege a interface conectada do dosya em um celular. Usa o hardware biométrico já configurado no sistema. Não substitui a senha da conta, não ativa a verificação em duas etapas, não muda a criptografia dos arquivos na nuvem nem revoga sessões.

O controle está disponível a toda conta conectada, qualquer que seja o plano ou função no espaço de trabalho. O dosya oculta toda a seção **Bloqueio** se o aparelho não informar hardware biométrico ou biometria registrada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho do bloqueio biométrico: controle Security e teste de desbloqueio ao voltar do segundo plano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ative a preferência local, coloque o dosya em segundo plano e volte para conferir o bloqueio de acesso real. <a class="workflow-map-full" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Configure Face ID, Touch ID ou uma biometria Android compatível nas configurações de segurança do celular.
- Entre na conta dosya cujo acesso pelo app você quer proteger.
- Lembre-se da senha da conta e mantenha disponível qualquer método de recuperação da verificação em duas etapas. O bloqueio do app não recupera a conta.
- Termine ou pause trabalhos sensíveis com arquivos antes de testar, para que o cancelamento da solicitação biométrica não interrompa uma ação em revisão.

## Passos

1. No dosya, abra **Configurações**.
2. Selecione **Segurança**, com a descrição **Senha, 2FA e biometria**. A tela de destino se chama **Senha e 2FA**.
3. Em **Bloqueio**, ative **Desbloquear com biometria**. A preferência é salva na hora. A implementação atual não pede confirmação da biometria nesse momento.
4. Abra outro app para colocar o dosya totalmente em segundo plano. Só exibir o painel biométrico do sistema cria um estado inativo, não um evento real de segundo plano. Por isso, o dosya não repete a solicitação em ciclo após desbloquear com sucesso.
5. Volte ao dosya. O sistema mostra a solicitação com **Desbloquear dosya.dev**.
6. Use a biometria registrada. Se cancelar ou a autenticação falhar, aparece **Travado** com o botão **Destravar**. Toque nele para tentar de novo.
7. Reabra **Configurações → Segurança** e confirme que **Desbloquear com biometria** continua ativo após reiniciar o app normalmente.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidade do perfil dosya para confirmar qual conta conectada está protegida pelo bloqueio local do app." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira a identidade do perfil antes de testar um bloqueio do dispositivo em um celular compartilhado. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Voltar de um estado real de segundo plano aciona a autenticação local antes de exibir as abas da conta conectada. Uma verificação bem-sucedida abre o app na hora. Se você cancelar ou a autenticação falhar, a tela **Travado** permanece visível e oferece a ação **Destravar** novamente.

## Efeitos no aparelho e na conta

- A preferência fica no armazenamento seguro do aparelho, vinculada à instalação. A preferência é mantida de propósito ao sair explicitamente ou limpar dados durante a troca de conta. Assim, a próxima conta conectada nesse celular também fica protegida.
- Se o hardware biométrico ficar indisponível ou todas as biometrias forem removidas, o dosya permite abrir o app sem esse bloqueio, evitando impedir o acesso por uma verificação impossível. Registre a biometria no sistema de novo e volte ao controle.
- O app não envia um modelo biométrico ao dosya. A integração Expo de autenticação local só retorna se a verificação do sistema deu certo.
- O bloqueio vale ao voltar do segundo plano e ao iniciar o app. É separado do token de acesso de uma hora e da sessão móvel renovável de 60 dias.
- Desativar o controle remove a preferência local na hora e não exige permissão no espaço de trabalho.

## Solução de problemas

**A seção Bloqueio não aparece.** O código só a exibe se o sistema informar hardware compatível e biometria registrada. Configure uma nas configurações de segurança do sistema e reabra **Senha e 2FA**.

**Não houve solicitação ao ativar o controle.** Isso é esperado. Coloque o dosya em segundo plano, abra-o de novo e teste o bloqueio ao voltar.

**A tela continua em Travado.** Toque em **Destravar** e conclua a autenticação na janela do sistema. Se a biometria registrada não funcionar mais, feche o dosya, corrija ou remova o registro nas configurações do sistema e reabra o app. Sem biometria utilizável, o dosya abre sem esse bloqueio para você rever o controle.

**Trocar de conta não desativou a opção.** O bloqueio do app vale para o aparelho de propósito. Desative **Desbloquear com biometria** na nova sessão se não for adequado para o novo usuário.

## Guias relacionados

- [Entrar no dosya pelo celular](/account/mobile-sign-in)
- [Revisar e revogar sessões](/account/sessions)
- [Trocar de conta no app para celular](/account/mobile-switch-account)
