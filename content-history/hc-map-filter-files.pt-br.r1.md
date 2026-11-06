---
{
  "articleId": "hc-map-filter-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtre arquivos no mapa",
  "summary": "Filtre o mapa web por pasta, datas UTC inclusivas ou locais aproximados, sem mudar metadados dos arquivos nem a listagem principal de Arquivos.",
  "category": "files",
  "articleSlug": "map-filter-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/web/src/components/map-filter-panel.tsx, apps/web/src/pages/map.tsx, apps/api/src/pages/api/map/pins.ts e apps/api/src/lib/location/origin.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "filtrar arquivos no mapa",
    "fluxos do mapa de fotos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "983869d7744a6da7e03d75bffc408b90b290186cbe95b6d35a8f77461bbffbc3"
}
---
O mapa no navegador filtra marcadores por pasta e data. Separadamente, permite incluir ou ocultar locais aproximados. Os filtros só afetam a resposta do mapa. Não editam arquivos nem alteram a página **Arquivos**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" alt="Mapa em quatro etapas no tema claro: Map, filtro de data compatível, conferência dos marcadores correspondentes e atualização." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A imagem mostra abrir Map, escolher um filtro de data compatível, confirmar mudanças nos marcadores e reabrir a visualização. <a class="workflow-map-full" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Comportamento dos filtros**

É preciso ter acesso à página de arquivos. Senão, a API retorna **You don't have access to the files page**. Um membro restrito a uma pasta só filtra dentro da subárvore permitida. Escolher uma pasta inclui os descendentes. **De** e **Até** usam os limites inclusivos do dia UTC, que podem diferir da meia-noite local.

## Etapas

1. Abra **Mapa** no app web e anote as contagens atuais: **located**, **approximate** e **scanning…**, se houver.
2. Escolha **Todas as pastas** para abrir **Filtrar mapa por pasta**. Escolha uma pasta permitida e selecione **Aplicar pasta**. O filtro inclui todos os descendentes.
3. Defina **De** ou **Até** se necessário. Use ambos para um período fechado. O servidor avalia as datas inclusivas em UTC.
4. Desative **Mostrar locais aproximados** para ver só coordenadas GPS incorporadas. A origem do envio é aproximada e pode indicar VPN ou gateway, em vez do ponto de captura.
5. Aguarde a resposta atualizada do mapa com no-store e confira se a contagem de marcadores corresponde à pasta e ao intervalo desejados.


**Limpe e diagnostique**

**Limpar** limpa os campos de pasta, **De** e **Até**. Não redefine **Mostrar locais aproximados**. Confira essa opção separadamente. Se todos os itens forem aproximados e ela estiver desativada, o mapa mostra **Sem marcadores** e **Todos os locais são aproximados. Ative a opção acima para vê-los.**

Marcadores de arquivos excluídos, ocultos e bloqueados são omitidos. Pastas seguem outras regras de visibilidade. Sua presença no mapa não prova que todos os arquivos descendentes podem ser lidos. Uma verificação pendente pode mostrar temporariamente **Ainda não há arquivos ou pastas com localização** com **Procurando locais nos seus arquivos…**. Filtros são reversíveis e não mudam coordenadas, datas de captura, pasta dos itens nem bytes armazenados.

## Resultado esperado

O mapa web mostra só marcadores na subárvore permitida que você escolheu e no intervalo inclusivo de datas UTC. Marcadores aproximados são incluídos ou excluídos pela opção separada.

## Guias relacionados

- [Explore arquivos no mapa](/files/file-map)
- [Visualize arquivos](/files/preview-files)
