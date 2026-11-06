---
{
  "articleId": "hc-mobile-push-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija notificações push que não chegam ao celular",
  "summary": "Diagnostique o push no celular conferindo o canal do dosya, a permissão do sistema, o registro do aparelho físico, a conta atual e a rota compatível da notificação.",
  "category": "account",
  "articleSlug": "mobile-push-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx, apps/mobile/app.config.ts, apps/api/src/lib/notifications/push.ts, apps/api/src/lib/notifications/notify.ts e testes de push. Nenhum aparelho físico foi registrado e nenhuma entrega em produção foi feita.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "resolver problemas de push no celular",
    "atividades e notificações no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc897c2a6d045ac68333d2aa79c94735da9ee0749b7ee98269a77f2793b923bb"
}
---
A entrega de push passa por etapas independentes: evento elegível, preferências da conta, busca do registro de push no servidor, token Expo válido, transporte pelo Expo e regras de exibição do sistema operacional.

<figure class="help-screenshot"><a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp" alt="Diagnóstico do push no celular por entrega In-app, preferência Push, permissão do sistema, registro do token e tratamento da rota." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Separe a criação do item na caixa de entrada da exibição no aparelho para descobrir em qual etapa o push falhou. <a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Confira o e-mail da conta em **Ajustes** e abra **Notificações**. O registro de push pertence a essa conta e a esta instalação.
2. Confira **No app** separadamente. Desativá-lo oculta as linhas da caixa de entrada, mas o planejamento de entrega ainda pode enviar por e-mail ou push se esses canais estiverem ativados. O aviso atual no celular exagera essa relação.
3. Desative **Notificações push**, aguarde a requisição da mudança e ative de novo. Ativar salva o canal e pede explicitamente permissão ao sistema antes de registrar o token Expo.
4. Permita notificações se a solicitação aparecer. Se não puder aparecer, abra as configurações do iOS/Android para dosya.dev e ative alertas ali.
5. Teste em um celular físico com um evento inofensivo cujo grupo esteja ativado. Simuladores retornam **Push exige um aparelho físico.**
6. Abra a caixa de entrada mesmo sem aparecer uma faixa. Uma linha comprova que a notificação foi criada. O push no celular ainda pode falhar na busca do registro, validação do token, entrega pelo Expo ou exibição pelo sistema.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular para diagnosticar push em um aparelho físico." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Versões de lojas e diretas precisam da configuração de push da plataforma funcionando para registrar o aparelho. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

No login, o dosya executa um registro que pede permissão só uma vez. Após a tentativa de pedir permissão no aparelho, as próximas aberturas só registram em silêncio se a permissão já existir. Uma versão sem configuração EAS informa **Push não configurado nesta build (sem ID de projeto EAS).** No Android, o app cria o canal **Notificações** com importância alta. Você ainda pode silenciá-lo nas configurações do sistema.

O push em primeiro plano pede faixa, item na lista de notificações e som, mas não define um indicador no ícone do app. Toques que abrem o app fechado aguardam a restauração da sessão. Uma rota exclusiva da web abre a caixa de entrada, sem tentar abrir uma tela inexistente no celular.

## Resultado esperado

O evento elegível aparece na caixa da conta e, quando a política do sistema permite, como notificação no aparelho. Ao selecioná-lo, você vai para um recurso compatível no celular ou para a caixa de entrada.

## Solução de problemas

**O push está ativado, mas a permissão foi negada.** As configurações são salvas antes do registro do aparelho. Mude a permissão no sistema e desative e reative o push para registrar o token.

**O push parou após trocar de conta.** Ao sair, o app tenta cancelar o registro enquanto ainda tem credenciais. No login, reatribui o token. Confira a nova conta e repita o registro se o aparelho ficou sem conexão em qualquer uma das etapas.

**O evento está na caixa, mas nenhum aparelho o recebe.** O servidor lê registros ativos de push do iOS e Android, ignora tokens fora do formato aceito pelo Expo e envia as mensagens restantes pelo Expo. Tente registrar de novo primeiro. Depois, o suporte pode distinguir uma falha na busca do registro de uma falha de transporte pelo Expo.

**Só alguns assuntos chegam.** Confira **Notificações sobre**. Um grupo silenciado bloqueia eventos opcionais. E-mails obrigatórios têm comportamento separado e não comprovam que o push deveria chegar.

## Guias relacionados

- [Confira a permissão de push no sistema operacional](/account/mobile-permissions)
- [Siga a lista completa de verificação de notificações](/troubleshooting/notifications)
