---
{
  "articleId": "hc-file-map",
  "locale": "pt-br",
  "revision": 1,
  "title": "Explore arquivos no mapa",
  "summary": "Use o mapa do dosya para achar arquivos e pastas por EXIF ou origem do envio, aplicar filtros de data e pasta e entender regras de privacidade e acesso.",
  "category": "files",
  "articleSlug": "file-map",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com base em apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx e apps/web/src/components/map-filter-panel.tsx. O mapa em produção não foi consultado de forma independente. Verificação restrita do código em 2026-10-23 com apps/api/src/lib/location/origin.ts e apps/api/src/lib/location/exif.ts: a validação exclui o par Null Island (0,0), não toda latitude ou longitude válida de zero. Data da revisão completa original mantida. Nenhum mapa em produção foi consultado.",
  "related": [
    "hc-search-files",
    "hc-preview-files"
  ],
  "keywords": [
    "mapa de arquivos",
    "fotos com localização",
    "metadados de localização",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "2c4e75f99da34f2c859372639f23daa01b33f9a9b3ecf89d28f1110b43da6539"
}
---
O mapa exibe marcadores com localização de arquivos e pastas retornados para o espaço de trabalho atual e o limite de pasta atribuído. Um arquivo pode usar GPS exato dos metadados da imagem ou a origem do envio aproximada. Pastas sempre usam a origem do envio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-map-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-map-workflow-map-2026-10-14.webp" alt="Fluxo do mapa do dosya: distinguir marcadores EXIF GPS, origens do envio aproximadas, verificações pendentes e filtros de pasta ou data." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use contagens e filtros para separar posições EXIF exatas de locais aproximados de envio antes de abrir um item do mapa. <a class="workflow-map-full" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de usar dados de localização

O dosya obtém a origem do envio pela localização da rede informada na requisição de envio. É aproximada e pode indicar a saída de uma VPN, gateway do escritório ou rede móvel, em vez de onde o arquivo foi criado. Se a verificação posterior achar EXIF GPS, a coordenada exata substitui essa origem no arquivo. Pastas não têm EXIF e mantêm a origem aproximada.

Desativar o registro de origem do envio no espaço de trabalho remove do mapa marcadores de arquivos e pastas derivados de IP. Marcadores EXIF ainda podem aparecer. Coordenadas ausentes, fora dos limites e o par `(0, 0)` não são salvos. Um ponto válido no equador ou meridiano principal não é recusado só porque uma coordenada é zero. A localização pode revelar padrões sensíveis de viagem ou trabalho. Confira o rótulo de origem antes de compartilhar o mapa.

## Etapas

1. Abra **Mapa** no espaço de trabalho desejado. Sua função precisa permitir a página de arquivos. Senão, a API retorna `You don't have access to the files page`.
2. Leia os estados: `located` conta marcadores EXIF GPS, `approximate` conta origens do envio e `scanning…` informa arquivos à espera de extração de localização.
3. Na web ou no computador, escolha **Mostrar locais aproximados** só quando origens aproximadas forem úteis. Elas aparecem por padrão, e a opção controla se continuam visíveis.
4. Use **Todas as pastas** na web ou **Qualquer lugar** no computador para escolher uma pasta. O filtro inclui a pasta e todos os seus descendentes. Membros restritos a uma pasta não podem filtrar fora da subárvore atribuída.
5. Informe datas **De** ou **Até** se necessário. A web interpreta cada dia pelos limites UTC. O computador usa os limites do dia local. Arquivos usam a data de captura se houver, senão a de envio. Pastas usam a de criação.
6. Desloque o mapa ou ajuste o zoom até a área desejada. Selecione um marcador ou agrupamento e confira o nome do arquivo ou pasta antes de continuar.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador do dosya para conferir identidade e detalhes de um item aberto por um marcador do mapa." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Após abrir um arquivo do mapa, compare os detalhes do visualizador com o marcador escolhido para não confundir locais próximos. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O mapa limita coordenadas ao espaço de trabalho e à subárvore atribuída. Os marcadores de arquivo não incluem arquivos excluídos, ocultos ou bloqueados. Os marcadores de pasta não incluem pastas excluídas e seguem os mesmos filtros de subárvore e data, mas a consulta não aplica as regras de ocultação ou bloqueio de arquivos. Imagens raster podem usar miniaturas. Outros arquivos e pastas usam ícones. O marcador de arquivo abre o visualizador. O de pasta abre a pasta em Arquivos.

Requisições do mapa retornam com `Cache-Control: no-store`. O celular ainda considera a consulta de marcadores atualizada por cinco minutos e oferece marcadores simples, sem o painel de filtros da web e do computador.

## Solução de problemas

- **Aparece `No geotagged photos yet` ou `No files or folders with a location yet`.** Confira EXIF GPS nos arquivos, registro de origem do envio e se a verificação ainda está pendente.
- **Aparece `All located items are approximate - enable the toggle above to see them.`.** Ative **Mostrar locais aproximados** ou envie uma imagem com EXIF GPS.
- **Aparece `No pins to show` após filtrar.** Escolha uma pasta mais ampla, remova um limite de data ou pressione **Limpar**. No mapa, **Limpar** limpa pasta, **De** e **Até**. Não muda a opção de locais aproximados.
- **O celular mostra `Couldn't load your map.`** Confira o espaço de trabalho ativo e a conexão e pressione **Repetir**.

## Guias relacionados

- [Busque arquivos](/files/search-files)
- [Visualize arquivos](/files/preview-files)
