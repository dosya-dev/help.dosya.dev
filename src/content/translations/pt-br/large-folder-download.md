---
{
  "articleId": "hc-large-folder-download",
  "locale": "pt-br",
  "revision": 1,
  "title": "Dividir o download de uma pasta grande da nuvem",
  "summary": "Compare uma pasta grande do dosya com os limites de 10.000 arquivos e 5 GiB por arquivo compactado. Divida com segurança e resolva problemas quando só alguns downloads ZIP começarem.",
  "category": "uploading",
  "articleSlug": "large-folder-download",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferidos o fluxo, os limites por arquivo compactado, os tempos das partes e as mensagens exatas de recuperação em apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts e apps/api/src/lib/archive-stream.ts. Só evidências do repositório local. Nenhuma requisição em produção.",
  "related": [
    "hc-download-folder-archive",
    "hc-slow-transfer"
  ],
  "keywords": [
    "download de pasta grande",
    "dividir download ZIP",
    "limite de arquivo compactado de 5 GiB",
    "exportação do armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "fcf238ac655988e0f588c7d77912518dc3d0d1cfcefa99b74ccaa53a657fa5b3"
}
---
O dosya transmite ZIPs de pastas direto ao navegador, sem acumular os bytes do arquivo compactado em Arquivos antes de começar a salvar. Árvores grandes ainda têm dois limites máximos por arquivo compactado: **10.000 arquivos incluídos** e **5 GiB** de dados de origem.

O limite de cinco gibibytes é verificado antes de transmitir o fluxo. O navegador pode precisar de mais espaço em disco para guardar o ZIP e qualquer cópia extraída. Confira o armazenamento local disponível antes de tentar uma exportação grande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" alt="Pasta grande da dosya dividida em seleções de subárvores menores, cada uma abaixo de 10.000 arquivos e 5 GiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use pastas filhas como lotes estáveis quando a pasta superior inteira não couber em um arquivo compactado. <a class="workflow-map-full" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Arquivos**, encontre a pasta superior e confira **Informações** se precisar do tamanho ou da quantidade de itens exibidos.
2. No menu dessa pasta, escolha **Baixar**.
3. Acompanhe a lista de downloads do navegador. A resposta chega em fluxo como `dosya-download.zip`. O progresso ali é o indicador confiável de conclusão.
4. Se o download do ZIP for concluído, abra-o e confira a árvore antes de criar outra cópia.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Seleção em Files da dosya pronta para baixar pastas filhas grandes em arquivos compactados ZIP separados." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Selecionar pastas filhas separadamente dá a cada ZIP resultante seus próprios limites de tamanho e entradas. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Dividir uma pasta que ultrapassa um limite

Se a aba temporária de resposta mostrar **“Archive too large (max 5 GiB)”**, volte à pasta superior e baixe as pastas filhas separadamente. Para **“Too many files to archive at once (max 10000)”**, divida por subpasta até cada árvore solicitada ter no máximo 10.000 arquivos para baixar.

Se um diretório tiver muitos arquivos soltos, selecione grupos menores e escolha **Baixar ZIP**. O cliente no navegador inclui até **300 IDs selecionados** por requisição. Ele pode iniciar até **20 ZIPs** por ação em lote. Uma requisição que exija mais partes é recusada antes de qualquer download.

Use uma lista escrita dos nomes das pastas filhas ou intervalos de seleção. Todos os arquivos compactados recebem o nome `dosya-download.zip` do servidor. Só identifique as cópias locais concluídas pelo lote de origem após o navegador informar que cada download terminou.

## Entender o progresso de várias partes

Para uma seleção em lote que exige vários ZIPs, o dosya inicia as partes em sequência e informa imediatamente o número previsto: **“Itens demais para um único arquivo. Serão preparados N arquivos ZIP.”** O aviso de sucesso indica requisições iniciadas, não conteúdo ZIP já salvo por inteiro.

Se uma parte retornar uma página de erro em vez de um anexo, **Problema ao baixar** informa depois quantos downloads previstos começaram e quantos não puderam ser preparados. Não identifica os IDs que falharam. Siga a lista de origem anotada em grupos menores e compare os caminhos nos ZIPs concluídos para identificar cópias locais duplicadas.

## Resolver outros bloqueios

- **No items found**: atualize a pasta. Conteúdo removido, inacessível, oculto ou bloqueado pode receber essa mesma resposta neutra.
- **Mensagem de pasta vazia**: não há bytes de arquivos na árvore solicitada. Baixe outra pasta filha em vez de repetir a mesma.

## Resultado esperado

Cada lote da lista tem um ZIP concluído abaixo dos dois limites de arquivo compactado. Crie um diretório local superior e extraia cada lote dentro dele. Compare os caminhos das pastas filhas baixadas com os do dosya e confira nomes numerados por conflito ou avisos `MISSING - <original filename>.txt`. Mantenha a origem na nuvem até todos os lotes abrirem e uma amostra de cada ramo extraído puder ser lida.

## Guias relacionados

- [Baixar uma pasta como ZIP](/uploading/download-folder-archive)
- [Resolver lentidão em uma transferência](/troubleshooting/slow-transfer)
