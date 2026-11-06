---
{
  "articleId": "hc-desktop-map-filters",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtre o mapa de fotos no computador",
  "summary": "Filtre o mapa por subárvore de pasta ou datas locais inclusivas. Veja os marcadores se atualizarem na hora e use Limpar para remover todos os critérios da consulta.",
  "category": "desktop",
  "articleSlug": "desktop-map-filters",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/map/MapFilterPanel.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts e apps/desktop/tests/e2e/map.spec.ts. Conferidos controles Qualquer lugar/pasta, escopo recursivo, limites inclusivos do dia local, uso da data de envio sem data de captura, consultas imediatas, Limpar e independência da opção de locais aproximados. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "filtros do mapa no computador",
    "computador mapa duplicatas e mídia",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "4258fc5e2ec132db0ce48be460a97e5ecd66f37eaa8f63e78ed43d4a052834da"
}
---
O mapa do computador aceita uma pasta e um intervalo de datas **De**/**Até**. Não há filtro por tipo de arquivo nem botão para aplicar. Mudar um controle solicita e enquadra imediatamente os marcadores correspondentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" alt="Filtros de Map no computador para Everywhere ou subárvore de pasta permitida e datas From e To inclusivas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Clear remove a pasta e as datas escolhidas. Uma função restrita a uma pasta continua na subárvore atribuída. <a class="workflow-map-full" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra **Mapa** no espaço de trabalho pretendido. O seletor lista as pastas retornadas para sua área acessível. **Qualquer lugar** remove a escolha opcional de pasta mais restrita. Para membros limitados a uma pasta, a API ainda restringe a requisição à pasta atribuída e aos seus descendentes. Os filtros só mudam a consulta atual do mapa.

## Etapas

1. Abra o seletor e escolha uma pasta. Seus descendentes são incluídos recursivamente, então itens com localização em pastas internas continuam elegíveis.
2. Defina **De** para incluir registros a partir de 00:00:00 desse dia no calendário local.
3. Defina **Até** para incluir registros até 23:59:59 do dia local escolhido. São usadas a data e a hora de captura da foto, quando disponíveis. Caso contrário, valem a data e a hora de envio.
4. Veja os marcadores se atualizarem após cada mudança. Use **Mostrar locais aproximados** separadamente para incluir marcadores do IP do envio.
5. Selecione **Limpar** para remover a pasta e as duas datas. O botão só aparece com pelo menos um desses três controles ativo. Um membro restrito a uma pasta volta à subárvore atribuída, sem ganhar visão do espaço de trabalho inteiro.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Contexto do espaço de trabalho no dosya para computador ao escolher a subárvore de pasta que Map deve consultar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O espaço de trabalho ativo determina tanto as pastas disponíveis quanto os resultados de localização filtrados. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Filtrar não regrava metadados armazenados. Os limites do dia local fazem a mesma seleção de datas representar valores de data e hora Unix diferentes em fusos horários distintos do sistema.

## Resultado esperado

Ficam só marcadores da subárvore escolhida e do intervalo inclusivo de datas. Limpar restaura a consulta mais ampla permitida pela função e mantém a opção de locais aproximados no estado atual. O acesso restrito a uma pasta continua limitado à subárvore atribuída.

## Solução de problemas

Se uma foto aparecer fora da data esperada, veja se ela tem data e hora de captura. Sem esses dados, valem a data e a hora do envio. Confirme também o fuso horário atual do computador antes de comparar os limites dos dias.

Se escolher uma pasta pai omitir um item interno, limpe as datas e confira se ele tem localização GPS ou aproximada utilizável. **Sem marcadores** também pode indicar que todos os marcadores restantes são aproximados e a opção está desativada.

## Guias relacionados

- [Explore o mapa](/files/file-map)
- [Revise duplicatas](/files/review-duplicates)
