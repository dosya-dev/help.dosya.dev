---
{
  "articleId": "hc-cloud-import-browse-provider",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegar em uma conta da nuvem conectada antes de importar",
  "summary": "Navegue com segurança no provedor conectado, entenda rótulos e páginas do seletor e mantenha a seleção exata ao percorrer as pastas remotas antes de importar.",
  "category": "integrations",
  "articleSlug": "cloud-import-browse-provider",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/types.ts. O comportamento de “Navegar em uma conta da nuvem conectada antes de importar” em produção não foi testado. Esta revisão aguarda publicação. Rótulos de importação reconferidos em 2026-10-22 em apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx e apps/web/src/components/cloud-import/connected-accounts-card.tsx: páginas de provedores usam rótulos específicos. Linhas de contas usam Importar. A data lastReviewed do artigo completo não mudou.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "navegar no provedor para importar da nuvem",
    "operações de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "c224d19c7a289553024a6f70dc1033ec71c10009b31a661dab929b3f409bb048"
}
---
O seletor permite navegar em modo só de leitura no Google Drive, OneDrive ou Dropbox. Abrir uma pasta muda o que você pode conferir. Marcá-la seleciona toda a subárvore para importação, sem precisar abrir cada pasta filha.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas para navegar na conta conectada antes de importar: abrir Import files do provedor e conferir o título, conferir o e-mail e voltar a Home após trocar de conta, selecionar só linhas importáveis e conferir cada rótulo de conversão de documento do provedor, conferir a contagem selecionada e o destino na raiz do espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Abra Import files do provedor desejado e confira o título do seletor” e termina com “Confira a contagem selecionada e confirme o destino na raiz do espaço de trabalho”. <a class="workflow-map-full" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra a página de integração do provedor, escolha o botão de importação específico dele e confira se o título indica **Importar de Google Drive**, **OneDrive** ou **Dropbox**, conforme desejado.
2. Se houver seletor de conta, confira o e-mail antes de navegar. Trocar de conta faz o caminho de navegação voltar a **Início** e limpa a seleção anterior.
3. Escolha o nome de uma pasta para entrar nela. Use o caminho de navegação para voltar a **Início** sem perder as seleções dessa conta.
4. Marque só as linhas desejadas. Mantenha desativadas as entradas **Não é possível importar** e observe a extensão exata dos documentos do provedor marcados como **will import as …**.
5. Escolha **Carregar mais** sempre que aparecer, pois a lista atual é só uma página do provedor. Uma página vazia, após o carregamento, mostra **Esta pasta está vazia.**
6. Compare a contagem de itens selecionados no rodapé com sua lista, confirme **importing into workspace root** e mantenha o diálogo aberto até concluir a conferência.

Um erro 429 do provedor mantém a tela atual e informa “retrying automatically in Ns”. Aguarde esse prazo em vez de reconectar. A mensagem **Não foi possível listar esta pasta** oferece o controle manual **Repetir**. **Reconecte esta conta antes de importar.** indica que o token salvo foi recusado e exige o processo separado de **Reconectar**.

## Resultado esperado

O caminho de navegação indica o local remoto conferido, cada linha marcada pertence ao e-mail escolhido, todas as páginas de resultados foram carregadas e a contagem do rodapé corresponde às raízes a importar. Selecionar uma pasta conta como uma raiz, mesmo que a descoberta depois inclua todos os seus descendentes.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Acompanhar uma importação](/integrations/import-progress)
