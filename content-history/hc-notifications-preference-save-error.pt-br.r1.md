---
{
  "articleId": "hc-notifications-preference-save-error",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva uma falha ao salvar preferências de notificação",
  "summary": "Resolva o erro ao salvar: tente mudar uma configuração de notificação de novo, confira a sessão conectada e confirme o valor em uma nova consulta ao servidor.",
  "category": "account",
  "articleSlug": "notifications-preference-save-error",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/groups.ts e testes de falhas nas preferências. Nenhuma configuração de conta em produção foi gravada.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "erro ao salvar preferência de notificação",
    "configurações de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "77a62530a5016bb41ca937a9c0a8b3674a6e2ee3c2a77aa54edc65008c557cb3"
}
---
Uma preferência de notificação só é salva quando a requisição PUT autenticada é bem-sucedida. O erro genérico exato no celular é **Não foi possível salvar. Tente.** O título do aviso na web é **Erro ao salvar**.

<figure class="help-screenshot"><a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para erro ao salvar notificações: carga inicial, atualização parcial autenticada, reversão, nova consulta e registro de push." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A configuração confirmada pelo servidor é o valor que permanece ao reabrir a página. <a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Confirme a conta conectada e reabra as configurações de notificação. Se aparecer **Configurações não carregadas.**, selecione **Repetir** antes de editar.
2. Mude um controle. Não use uma chave de API: `/api/me/notifications` exige uma sessão porque altera o comportamento da conta, não o acesso a arquivos.
3. Se o valor voltar ao anterior, restabeleça a conexão e confira se a sessão não venceu. Depois tente mudar o mesmo controle uma vez.
4. Saia da tela e reabra-a. O GET retorna o estado efetivo do servidor para os 14 grupos, as opções de ativação dentro deles e os três canais.
5. Se o push falhar, confira separadamente a permissão do sistema operacional e o suporte a aparelhos físicos. Um erro de registro nativo pode ocorrer depois de o canal da conta já ter sido salvo.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Configurações de notificação do perfil do dosya para confirmar no servidor uma preferência após nova tentativa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Reabra a configuração da conta conectada após resolver a falha ao salvar. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O endpoint ignora chaves desconhecidas. Agrupa registros válidos de preferências e canais e registra um evento de auditoria de atualização do perfil. Sem registro salvo, usa os padrões documentados. Assim, o valor recarregado pode vir do padrão, não de um registro no banco, mas ainda define o comportamento da entrega.

## Resultado esperado

O controle editado mantém o valor ao recarregar as configurações e rege as próximas notificações elegíveis. Salvar a preferência não muda arquivos, compartilhamentos, funções no espaço de trabalho nem linhas já existentes na caixa.

## Solução de problemas

**A tela não sai do erro de carregamento.** Entre de novo ou confira a conexão com a API. Depois toque em **Repetir**. Só é possível editar quando a lista do servidor é carregada.

**A mensagem traz um erro específico do servidor.** Resolva essa condição primeiro. O celular mostra `Error.message` em vez de substituí-la pelo erro genérico.

**Só o push continua falhando.** A configuração salva na conta não basta sem um token da plataforma. Corrija a permissão do sistema e alterne o push de novo em um aparelho físico com a versão do app configurada.

## Guias relacionados

- [Edite as preferências de notificação desde o início](/account/notification-preferences)
- [Confira as notificações de segurança](/account/security-notifications)
