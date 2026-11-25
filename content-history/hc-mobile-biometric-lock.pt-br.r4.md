---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "pt-br",
  "revision": 4,
  "title": "Configure o PIN do app e ative a biometria",
  "summary": "Proteja o app com um PIN de seis dígitos, acrescente Face ID ou impressão digital, escolha quando bloquear e recupere o acesso se esquecer o PIN.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Código revisado localmente em 2026-11-08: apps/mobile/app/security.tsx, apps/mobile/src/auth/appLock.ts, apps/mobile/src/auth/PinScreens.tsx, apps/mobile/src/auth/AppLockGate.tsx, apps/mobile/src/auth/biometric.ts, apps/mobile/src/auth/purge.ts e apps/mobile/src/i18n/messages/en.json. Não houve teste em aparelho físico. A configuração do PIN, os avisos biométricos, o intervalo de bloqueio e a recuperação por PIN esquecido ainda dependem de teste físico. A revisão de 2026-10-14 cobria o fluxo biométrico anterior, não o fluxo atual com PIN.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "PIN do app móvel",
    "Face ID",
    "bloqueio por impressão digital",
    "PIN esquecido",
    "bloquear após"
  ],
  "sourceRevision": 7,
  "sourceHash": "3c6e6dc7e9aa0ee2656c91f8b577798ec3932c64805ca95717a90ecd826541f7"
}
---
**Bloqueio** protege o dosya neste celular com um PIN de seis dígitos. Depois de criar o PIN, você pode ativar Face ID ou impressão digital. O bloqueio é separado da senha da conta e da verificação em duas etapas.

## Configure o PIN

1. Abra **Configurações → Segurança**. A tela se chama **Senha e 2FA**.
2. Em **Bloqueio**, ative **Exigir PIN**.
3. Em **Crie um PIN de 6 dígitos**, digite o novo PIN.
4. Em **Digite o PIN de novo**, repita o número. Se os valores forem diferentes, comece de novo.
5. Selecione **Bloquear após** e escolha **Imediatamente**, **1 minuto**, **5 minutos**, **15 minutos** ou **1 hora**. O padrão é **1 minuto**.
6. Abra outro app pelo intervalo escolhido, volte ao dosya e digite o PIN para testar o bloqueio.

Ao iniciar o app após ele ter sido encerrado, você precisa desbloqueá-lo mesmo que tenha escolhido um intervalo maior. Você pode criar o PIN sem ter biometria no celular.

## Ative Face ID ou impressão digital

1. Configure Face ID, Touch ID ou uma impressão digital compatível nas configurações do celular.
2. Crie o PIN do dosya seguindo os passos acima.
3. Volte a **Configurações → Segurança → Bloqueio** e ative **Desbloquear com biometria**.
4. Conclua a verificação biométrica do sistema. A opção só é ativada depois de uma verificação bem-sucedida.
5. Deixe o app em segundo plano pelo intervalo escolhido e volte para testar.

Se a leitura biométrica falhar ou for cancelada, digite o PIN do dosya. A senha de desbloqueio do celular não substitui esse PIN. Se a opção biométrica não aparecer, confira se o PIN está configurado e se há uma biometria compatível registrada. Remover as biometrias não remove o bloqueio por PIN.

Uma instalação antiga com bloqueio apenas biométrico pode pedir **Defina um PIN para o Bloqueio** após o desbloqueio biométrico. Crie e confirme o PIN ou escolha **Desativar o Bloqueio** se não quiser continuar usando o bloqueio.

## Troque ou desative o bloqueio

Abra **Configurações → Segurança → Bloqueio → Alterar PIN**, digite o PIN atual e depois crie e confirme o novo.

Para desativar, desligue **Exigir PIN** e digite o PIN atual. Isso também desativa o desbloqueio biométrico. Sair da conta limpa o bloqueio do app. O próximo acesso neste celular começa sem o PIN antigo.

## Se você esqueceu o PIN

1. Na tela do PIN, selecione **Esqueceu o PIN?**.
2. Leia a confirmação. Prosseguir desconecta a conta neste celular, desativa o bloqueio e apaga os dados locais da conta, incluindo arquivos offline. Os arquivos na nuvem permanecem.
3. Selecione **Sair** quando puder entrar novamente com o método normal e a verificação em duas etapas, se exigida.
4. Entre na conta, crie outro PIN em **Configurações → Segurança** e salve novamente os arquivos de que precisa offline.

Após dez tentativas com PIN incorreto, o dosya desconecta a conta neste celular e limpa o bloqueio. Reiniciar o app não zera a contagem de tentativas. Use **Esqueceu o PIN?** em vez de continuar adivinhando.

## Resultado esperado

Ao voltar depois do intervalo escolhido, o dosya pede desbloqueio. O PIN funciona, e a biometria ativada oferece outra forma de abrir o mesmo app conectado.

## Guias relacionados

- [Entre no dosya pelo celular](/account/mobile-sign-in)
- [Revise e encerre sessões](/account/sessions)
- [Alterne contas no app móvel](/account/mobile-switch-account)
