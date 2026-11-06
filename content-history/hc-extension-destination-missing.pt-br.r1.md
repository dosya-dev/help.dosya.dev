---
{
  "articleId": "hc-extension-destination-missing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recupere um destino ausente na extensão",
  "summary": "Encontre um destino disponível na extensão: confira o acesso ao espaço de trabalho, as regras de pastas ocultas e o cache de uma hora, sem perder os envios na fila.",
  "category": "extension",
  "articleSlug": "extension-destination-missing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/api/routes.ts, apps/api/src/pages/api/folders/tree.ts. O comportamento de “Recupere um destino ausente na extensão” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "extensão destino ausente",
    "soluções de problemas da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "aad889d7ce0322fdf8f168e03656eafde9efc9947f282ffa7212ddfa5f777d2a"
}
---
Um destino pode faltar por causa do espaço de trabalho escolhido, da visibilidade da pasta, das permissões da função ou do cache de pastas de uma hora da extensão. O seletor não tem controle de atualização manual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" alt="Quatro painéis: confirmar o espaço de trabalho no seletor, buscar pastas permitidas, considerar o cache de uma hora e testar o destino recuperado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira a visibilidade do espaço de trabalho e da pasta, considere os resultados em cache e teste um salvamento inofensivo no destino recuperado. <a class="workflow-map-full" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a linha de destino abaixo de **Saving to** e confirme o espaço de trabalho no diálogo **Choose a folder**.
2. Se houver mais de um espaço de trabalho disponível para a extensão, mude para o desejado. Espaços de trabalho do Vault ficam ausentes de propósito, pois a extensão exclui destinos criptografados.
3. Digite o nome exato da pasta em **Search folders**. Membros com acesso restrito a uma pasta veem só a subárvore atribuída. Pastas ocultas são omitidas do resultado da API.
4. Confira a mesma conta no dosya se a pasta continuar ausente. A função precisa de `access_files` e a pasta deve estar visível dentro dos limites de acesso do membro no espaço de trabalho.
5. Considere o cache local de pastas de uma hora. Não há botão **Refresh**. Feche e reabra o seletor depois que o cache vencer ou use **New folder here** para criar um destino adequado, pois essa ação invalida a árvore em cache.
6. Selecione a linha recuperada e faça um salvamento inofensivo. Confira se a entrada concluída em **Recent saves** indica essa pasta antes de usá-la para conteúdo privado.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Tela de autorização da extensão dosya com descrição das permissões limitadas de salvamento e acesso a pastas." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>A autorização permite salvar e criar pastas. A visibilidade das pastas ainda segue a participação no espaço de trabalho e as regras de acesso. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma pasta disponível aparece e vira o destino em **Saving to**. Ou a ausência se explica pela exclusão do Vault, pelo acesso da função, pela restrição a uma pasta, pela ocultação ou pelo cache de uma hora.

Não saia da conta só para atualizar o seletor. Sair apaga tokens, destino, pastas recentes e em cache, origens bloqueadas, linhas de capturas locais na fila e seus dados. Arquivos já enviados continuam no dosya.

## Guias relacionados

- [Reconecte a extensão do navegador](/extension/extension-reconnect)
- [Confira as permissões da extensão](/extension/extension-permissions)
