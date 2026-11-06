---
{
  "articleId": "hc-extension-session-expired",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de sessão vencida do Save to dosya no navegador",
  "summary": "Entre de novo se a atualização de token falhar, restaure o destino desejado e repita a tentativa na linha Signed out existente sem descartar capturas locais.",
  "category": "extension",
  "articleSlug": "extension-session-expired",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/lib/api/client.ts, apps/extension/src/lib/auth/refresh.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/entrypoints/popup/components/SignedOut.tsx, apps/web/src/pages/connect/extension.tsx. O comportamento de “Resolva sessão vencida do Save to dosya no navegador” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "sessão vencida da extensão",
    "detalhes de problemas da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 6,
  "sourceHash": "9788e478399dbeb2c2bbe328ab6ea4a7b6b86c6c1a35b547f11ecec974c56477"
}
---
A extensão repete uma requisição após atualizar um token de acesso vencido. Se a própria atualização for recusada, apaga os tokens salvos e o popup volta a exibir **Sign in with dosya**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" alt="Quatro painéis: identificar Signed out, selecionar Sign in with dosya, restaurar Account e Saving to e repetir a linha original." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Restaure a autenticação sem descartar a captura com falha. Use Retry now nessa linha existente da fila. <a class="workflow-map-full" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra o popup e distinga uma tela sem login ou uma linha **Signed out** dos estados temporários, como **Waiting for network**.
2. Selecione **Sign in with dosya**. O navegador abre a autenticação normal do dosya. Senhas, chaves de acesso e verificação em duas etapas ficam na página do dosya.
3. Em **Conectar a extensão Salvar no dosya ao `<browser>`**, confira as capacidades de salvar, criar pastas e compartilhar arquivo individual e selecione **Permitir**.
4. Volte ao popup e confirme o e-mail da conta e o destino **Saving to**. A extensão não exclui, renomeia nem move arquivos nem gerencia configurações da conta, da equipe ou de cobrança.
5. Encontre a linha original com falha e selecione **Retry now**. Uma linha que falhou com **Signed out** não é retomada automaticamente só porque a autenticação foi concluída.
6. Abra a linha concluída e confirme que ela aponta para um arquivo no destino desejado antes de limpar outros dados locais.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Página de autorização Connect Save to dosya com Allow, Cancel e as capacidades limitadas da extensão." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>A autenticação normal do dosya conclui antes da aprovação da autorização limitada da extensão. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O popup mostra a conta e o destino desejados, e a linha original é concluída após **Retry now**. Isso não exige um prazo inventado para o vencimento da sessão nem um controle **Reconnect** inexistente.

Evite sair da conta durante o diagnóstico: isso apaga tokens, configurações de destino, caches, dados de login pendente, linhas da fila e dados binários capturados. Arquivos enviados ficam no dosya.

## Guias relacionados

- [Reconecte a extensão do navegador](/extension/extension-reconnect)
- [Confira permissões da extensão](/extension/extension-permissions)
