---
{
  "articleId": "hc-desktop-photo-map",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra o mapa de fotos no app para computador",
  "summary": "Abra o mapa do espaço de trabalho ativo, diferencie GPS de locais aproximados, lide com falhas de verificação ou do fundo do mapa e abra arquivos ou pastas mapeados.",
  "category": "desktop",
  "articleSlug": "desktop-photo-map",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts e apps/desktop/tests/e2e/map.spec.ts. Conferidos: origens EXIF/IP, restrição da configuração de origem do envio, rótulos com quantidades, estados vazios e do fundo do mapa, enquadramento inicial, destinos dos cliques e somente leitura. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mapa de fotos no computador",
    "computador mapa duplicatas e mídia",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "715f051dfa1b54aa714d79e834913c8885a67ebe5c5f3aaff3dd7ac4c0f43fa9"
}
---
O **Mapa** no computador mostra locais disponíveis no espaço de trabalho ativo. Metadados GPS das fotos criam marcadores exatos. Se o registro da origem do envio estiver ativo nesse espaço de trabalho, dados do IP do envio podem gerar locais aproximados de arquivos ou pastas, exibidos por padrão.

<figure class="help-screenshot"><a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp" alt="Map do espaço de trabalho com marcadores GPS exatos, locais aproximados de envio, quantidades e estados vazios." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O indicador de status distingue registros de localização GPS, aproximados e ainda em verificação no espaço de trabalho ativo. <a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Entre, selecione o espaço de trabalho pretendido e escolha **Mapa** na navegação do computador. O mapa lê registros de localização acessíveis. Abri-lo não adiciona metadados GPS, não move arquivos nem altera o histórico de envios.

## Etapas

1. Leia o indicador de status. Ele informa valores como **2 localizados**, **3 aproximados** e **1 em verificação…**.
2. Deixe **Mostrar locais aproximados** ativo para incluir posições registradas pelo IP do envio ou desative para ver só itens derivados de GPS. A opção não restaura dados aproximados que a configuração de origem do envio do espaço de trabalho não registrou.
3. Deixe o primeiro conjunto de resultados ser enquadrado automaticamente. O enquadramento inicial limita o zoom ao nível 12 para manter o contexto dos marcadores próximos.
4. Selecione um marcador de arquivo para abrir o visualizador desse arquivo. Um marcador de pasta leva à pasta em **Arquivos**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Navegação do espaço de trabalho no dosya para computador com destino Map e caminho de volta a Files." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Um marcador de arquivo selecionado abre o visualizador. Um de pasta volta ao local dela em Files. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Coordenadas exatas vêm dos metadados EXIF. As aproximadas podem refletir a rede de envio em vez de onde o conteúdo foi criado. Considere essa diferença antes de usar um marcador como prova da localização de uma pessoa.

## Resultado esperado

Itens acessíveis com localização aparecem no espaço de trabalho selecionado. Escolher um marcador abre o arquivo ou a pasta correspondente, sem alterar o item.

## Solução de problemas

**“O fundo do mapa está indisponível agora. Seus marcadores continuam funcionando.”** significa falha no fundo do mapa, mas os marcadores interativos seguem utilizáveis.

**“Sem fotos com localização”** aparece quando nada tem localização. Se o processamento continua, aparecem **“Ainda não há arquivos ou pastas com localização”** e **“Procurando locais nos seus arquivos…”**. Com locais aproximados ocultos, **“Sem marcadores”** pode vir seguido de **“Todos os locais são aproximados. Ative a opção acima para vê-los.”**

Se não houver marcadores aproximados ou de pastas, confira se o registro da origem do envio está ativo nesse espaço de trabalho. Desativá-lo exclui do mapa registros derivados de IP. A opção de locais aproximados só filtra os registros retornados pela API.

## Guias relacionados

- [Explore o mapa](/files/file-map)
- [Revise duplicatas](/files/review-duplicates)
