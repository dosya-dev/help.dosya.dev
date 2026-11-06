---
{
  "articleId": "hc-cloud-import-review-duplicates",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar nomes duplicados após importar da nuvem",
  "summary": "Confira os resultados de nomes iguais após importar, diferencie pastas mescladas de arquivos com falha e mantenha ambas as origens até comprovar que o conteúdo é idêntico.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/types.ts, apps/web/src/lib/cloud-import-toasts.ts. O comportamento de “Revisar nomes duplicados após importar da nuvem” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "revisar duplicatas da importação da nuvem",
    "verificação do resultado da importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "e3ea9d05c4ef86ae5038563da95e92a97dc5e40526218647a0fccb7d567ede9b"
}
---
Revise as duplicatas considerando as duas regras reais do mecanismo: pastas não excluídas de mesmo nome sob a mesma pasta pai são mescladas. Já um arquivo com o mesmo nome na pasta de destino impede a importação do arquivo recebido. O aviso de conclusão mostra contagens, não os nomes dos arquivos em conflito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para revisar nomes duplicados após importar da nuvem: salvar a contagem final de falhas antes de sair do resultado, comparar os itens diretamente na pasta do provedor com a pasta mesclada no dosya, conferir tamanho, data e conteúdo de cada arquivo de mesmo nome no destino, renomear de propósito, importar só a origem ausente e verificá-la." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Salve a contagem final de falhas antes de sair do resultado da importação” e termina com “Renomeie de propósito, importe só a origem ausente e verifique-a”. <a class="workflow-map-full" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Salve as contagens do aviso final, principalmente qualquer valor de falhas, antes de sair do resultado da importação.
2. Abra a pasta importada no nível superior e identifique onde o nome de uma pasta remota coincidiu com o de uma pasta já existente no dosya.
3. Compare os itens diretamente na pasta do provedor com os da pasta mesclada no dosya. Confira nomes e abra o conteúdo em vez de confiar só nos totais de itens.
4. Para cada arquivo esperado ausente, procure uma linha de mesmo nome no dosya, naquela pasta exata, e confira tamanho, data e conteúdo.
5. Mantenha a origem no provedor e o arquivo existente no dosya até decidir se vai renomear a origem, renomear o destino ou manter só um.
6. Após criar um nome único, importe só a origem ausente e confira se consegue abrir o segundo arquivo antes de excluir algo em outro lugar.

Um conflito de arquivos é uma falha do item, não uma confirmação de substituição, e nenhuma cópia de conflito é criada. Pastas reutilizadas mantêm a identidade e as datas existentes. Só pastas importadas recém-criadas recebem as datas de origem fornecidas pelo provedor. O Dropbox não fornece datas e horas de pastas.

## Resultado esperado

Cada arquivo esperado na origem está presente como cópia verificada no dosya ou tem a ausência explicada por uma falha causada por nome duplicado. Nenhum arquivo existente foi substituído, e os itens reunidos em cada pasta mesclada foram revisados com atenção.

## Guias relacionados

- [Acompanhar o progresso da importação](/integrations/import-progress)
- [Verificar a estrutura das pastas](/integrations/cloud-import-verify-folders)
