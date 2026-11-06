---
{
  "articleId": "hc-notifications-fix-reverting-preferences",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija preferências de notificação que voltam ao estado anterior",
  "summary": "Corrija um controle de notificação que volta ao estado anterior. Confira mudança antecipada na tela, erros de sessão e rede, registro do aparelho e valor confirmado pelo servidor.",
  "category": "account",
  "articleSlug": "notifications-fix-reverting-preferences",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts e testes do endpoint de preferências. Nenhum controle em produção foi alterado.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "corrigir preferências de notificação revertidas",
    "diagnóstico de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "31f5c7f74720598140b479bad7b4c691ee2877edb087f15c8e10c947748a756a"
}
---
Os controles de notificação mudam na hora. Depois, o dosya salva uma chave no servidor. Se a requisição falhar, o cliente restaura o valor anterior, sem mostrar a mudança como salva.

<figure class="help-screenshot"><a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp" alt="Recuperação de preferência: mudança antecipada na tela, retorno após falha ao salvar e nova leitura do servidor." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Recarregue após uma alteração para distinguir a preferência salva de um estado visual temporário. <a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Confira o e-mail da conta e abra as configurações de notificação com conexão estável.
2. Mude só um grupo ou canal. O celular mostra um estado local antecipado. A web também move o controle antes da resposta PUT.
3. Observe se aparece **Não foi possível salvar. Tente.** no celular ou **Erro ao salvar** na web com o erro do servidor.
4. Sem erro, saia das configurações e reabra para forçar uma nova leitura GET de `/api/me/notifications`.
5. Para push, confira também a permissão do aparelho. O canal é salvo no servidor antes do registro no celular. Quando o sistema recusa a permissão, o fluxo retorna normalmente, mostra o aviso de configurações e atualiza a consulta. Não reverte o valor salvo da conta nem remove explicitamente o estado visual antecipado.
6. Tente de novo após restabelecer a sessão autenticada ou a rede. Evite mudar vários valores rapidamente enquanto investiga uma falha ao salvar.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil do dosya como referência para reabrir preferências após falha ao salvar uma mudança antecipada na tela." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Uma nova leitura das configurações da conta revela o estado do controle salvo no servidor. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O endpoint aceita mapas parciais e salva só canais reconhecidos, 14 chaves de grupos ou opções compatíveis de ativação explícita `type:`. Uma chave de API não pode mudar essas configurações da conta: a rota exige autenticação por sessão. Os clientes enviam só uma chave alterada por requisição para não substituir edições de outra sessão aberta.

## Resultado esperado

Reabrir a tela mostra o valor desejado confirmado pelo servidor. Para push, a permissão do sistema e o registro do aparelho também correspondem ao canal da conta.

## Solução de problemas

**O valor volta imediatamente.** A chamada para salvar falhou e a interface desfez a mudança antecipada. Autentique-se de novo se necessário, reconecte-se e repita só essa alteração.

**Push aparece ativo após negar permissão.** Abra as configurações do aparelho, permita notificações e desative e reative o push. Salvar o canal e registrar no sistema são operações separadas.

**Outro aparelho mudou a configuração.** Atualize as duas sessões. Gravações parciais evitam que uma tela desatualizada envie de propósito seu mapa antigo inteiro. Mas vale a última gravação aceita para a mesma chave.

## Guias relacionados

- [Reveja o modelo de preferências após uma reversão](/account/notification-preferences)
- [Teste a entrega após salvar uma configuração](/troubleshooting/notifications)
