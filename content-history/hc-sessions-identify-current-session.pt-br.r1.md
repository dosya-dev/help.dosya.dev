---
{
  "articleId": "hc-sessions-identify-current-session",
  "locale": "pt-br",
  "revision": 1,
  "title": "Identificar a sessão atual do dosya",
  "summary": "Encontre o selo Atual no dosya, entenda como o cookie e o token do celular identificam a sessão e evite tentar revogar a credencial em uso neste dispositivo.",
  "category": "account",
  "articleSlug": "sessions-identify-current-session",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/sessions.tsx e apps/api/src/pages/api/me/sessions/index.ts. O comportamento das sessões em produção não foi testado.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "identificar a sessão atual",
    "detalhes do gerenciamento de sessões ativas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b2adf15fa79bd4900366576e4bd0af7f752ef0dfc5a4bec70dca879f94168aac"
}
---
O dosya marca a credencial que carregou **Sessões ativas** com o selo verde **Atual**. O servidor verifica separadamente o cookie de sessão do navegador e o token Bearer do celular. A linha atual pode ser de um navegador ou do app do dosya.

<figure class="help-screenshot"><a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp" alt="Mapa para identificar a sessão atual pelo selo Current, metadados active now, dispositivo e regra para sair." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O fluxo identifica a credencial que carregou a página antes de revogar uma sessão ou várias. <a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Sessões** no dispositivo que você quer manter conectado.
2. Encontre **Atual** ao lado do nome do dispositivo. Os metadados terminam em **active now**.
3. No navegador, compare o nome do navegador e o rótulo da plataforma: **Mac**, **Windows PC**, **Linux**, **iPhone**, **iPad**, **Android Phone** ou **Android Tablet**. Clientes não reconhecidos mostram **Unknown device**.
4. Uma credencial do app nativo pode aparecer como **Mobile app** e **dosya.dev app** se a identificação do cliente não permitir determinar o modelo do celular.
5. Se nenhuma linha for atual após carregar, não presuma que a mais recente é sua. Recarregue e entre novamente. A revogação em conjunto pode retornar **No active session** se nenhuma das credenciais for válida.
6. Saia normalmente para encerrar a credencial atual. Uma tentativa de revogação direta é recusada com **Cannot revoke your current session. Use logout instead.**

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Página Active sessions com duas linhas de navegador. A segunda, Unknown device, tem selo Current verde. Ambas mostram active now." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>A segunda linha de navegador da imagem tem o selo Current. Cada linha mostra Firefox, Brisbane, um endereço IP e active now. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Uma credencial vinculada do iOS Files ou macOS File Provider pertence ao dispositivo que a gerou. A revogação em conjunto preserva as credenciais vinculadas geradas por quem faz a requisição e remove as de outros dispositivos.

## Resultado esperado

A credencial que faz a requisição é identificada como **Atual** e mostra **active now**. Você pode escolher qual dispositivo manter antes de usar **Encerrar todas as outras sessões**, sem tentar adivinhar pelo tempo decorrido.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Revogar outras sessões](/account/revoke-other-sessions)
