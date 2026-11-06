---
{
  "articleId": "hc-sessions-revoke-all-others",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revogar todas as outras sessões ativas",
  "summary": "Mantenha a credencial Atual do dosya ao revogar as demais sessões de navegador, celular e dispositivos vinculados. Depois, confira a lista final e o acesso.",
  "category": "account",
  "articleSlug": "sessions-revoke-all-others",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/notifications/catalog.ts. O comportamento das sessões em produção não foi testado. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. A revogação em conjunto passou a considerar a preservação de credenciais vinculadas a quem faz a requisição e a propagação do cache. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "revogar todas as outras sessões",
    "detalhes do gerenciamento de sessões ativas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "4850c04d558014106f4519ae2554543e6b7ff95dcfa10dac942c37d8ac834089"
}
---
**Encerrar todas as outras sessões** remove as outras sessões ativas de navegador e credenciais de celular, preservando a credencial de quem faz a requisição e as diretamente vinculadas no mesmo dispositivo. O botão só aparece se a lista carregada tiver mais de uma linha.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp" alt="Mapa de quatro passos: Active sessions, controle de revogação, sessão desejada restante e conferência após atualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A sequência ilustrada abre Active sessions, lê e confirma o controle em conjunto, confere a sessão desejada restante e reabre a tela. <a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. No dispositivo que você quer manter conectado, abra **Perfil → Sessões** e confirme o selo verde **Atual**.
2. Confira quantas outras linhas aparecem. Se só restar a credencial de quem faz a requisição, o botão de revogação em conjunto fica oculto.
3. Selecione **Encerrar todas as outras sessões**. A interface desativa o controle durante a requisição.
4. Se funcionar, leia **Sessões revogadas — Todas as outras sessões foram encerradas.** A página recarrega a lista.
5. Se aparecer **Erro ao revogar.**, guarde a mensagem do servidor. Na ausência dela, aparece **Não foi possível revogar as outras sessões.** Quem não tiver cookie ou token Bearer ativo recebe **No active session**.
6. Confirme que o dispositivo atual e suas extensões vinculadas continuam utilizáveis. Os outros cookies de sessão são excluídos e os tokens de celular, revogados. Começa então a invalidação do cache. Outra instância isolada do worker ou cache de borda pode reter brevemente a autorização. Após a invalidação do cache se propagar, confira a recusa de uma nova requisição autenticada em um dispositivo sob seu controle cujo acesso esteja sendo revogado.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Active sessions com Revoke all other sessions, duas linhas Unknown device de navegador e Current na segunda." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>A captura de tela mostra o botão de revogação em conjunto acima de duas credenciais de navegador, com a inferior marcada como Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A ação não exclui arquivos na nuvem, conteúdo dos espaços de trabalho nem cópias já baixadas. É irreversível para essas credenciais: é preciso entrar novamente em cada dispositivo removido.

## Resultado esperado

O navegador ou app para celular atual e suas credenciais locais diretamente vinculadas continuam funcionando. Outros dispositivos perdem o acesso autenticado após a invalidação do cache se propagar. O dosya emite o aviso de segurança obrigatório **All sessions were signed out**, cuja contagem inclui sessões de navegador e tokens de celular.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Revogar outras sessões](/account/revoke-other-sessions)
