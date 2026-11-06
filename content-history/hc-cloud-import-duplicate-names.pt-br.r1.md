---
{
  "articleId": "hc-cloud-import-duplicate-names",
  "locale": "pt-br",
  "revision": 1,
  "title": "Lidar com nomes duplicados na importação da nuvem",
  "summary": "Preveja mesclas de pastas e conflitos de nomes de arquivos na importação da nuvem, teste uma amostra controlada e evite excluir qualquer uma das origens antes de uma revisão cuidadosa.",
  "category": "integrations",
  "articleSlug": "cloud-import-duplicate-names",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/lib/cloud-import/transfer.repo.unit.test.ts. O comportamento de “Lidar com nomes duplicados na importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "nomes duplicados na importação da nuvem",
    "operações de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "68af0b8b5d034b7917f16248c1777e82b41c6d41154cd51ea0ece5d45e98493e"
}
---
A importação da nuvem não tem uma regra geral de renomeação para “manter ambos”. Uma pasta de destino não excluída com o mesmo nome é reutilizada. Já um nome de arquivo ocupado nesse destino faz o item recebido falhar, em vez de substituir ou renomear o arquivo existente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para lidar com nomes duplicados na importação da nuvem: escolher uma pasta do provedor com um nome já usado no dosya, registrar ambos os arquivos antes de importar e comparar tamanho ou conteúdo, ler a contagem final de falhas pelo nome duplicado, abrir o arquivo existente no dosya e comprovar que a importação não o alterou." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Escolha uma pasta do provedor com um nome já usado no dosya” e termina com “Abra o arquivo existente no dosya e comprove que a importação não o alterou”. <a class="workflow-map-full" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. No provedor, escolha uma pasta pequena com um nome de arquivo que também exista na raiz do espaço de trabalho no dosya ou na pasta de destino correspondente.
2. Registre o tamanho ou conteúdo das duas versões antes de importar. Só os nomes iguais não indicam qual arquivo já está no dosya.
3. Selecione a pasta de teste com nome de arquivo duplicado, confira o rótulo da raiz de importação e inicie a tarefa.
4. Observe o aviso de conclusão da importação. Um nome de arquivo duplicado aumenta a contagem de falhas mesmo que outros itens sejam concluídos.
5. Abra a pasta reutilizada no dosya e compare o arquivo existente de mesmo nome com seu registro anterior à importação. Ele deve continuar igual.
6. Se precisar manter ambos na mesma pasta do dosya, renomeie um dos arquivos intencionalmente antes de uma segunda importação apenas dos itens ausentes.

A descoberta busca uma pasta não excluída de mesmo nome sob a mesma pasta pai e mapeia nela a subárvore remota. A inserção de arquivos usa a regra de nomes únicos do destino. Um registro em conflito causa falha do item após a liberação da reserva temporária de armazenamento. O mecanismo de importação da nuvem não cria o sufixo automático `(2)`.

## Resultado esperado

O conteúdo existente fica intacto. Os descendentes sem conflito são importados para a pasta criada ou reutilizada, e o arquivo duplicado é contado como falha. Após renomear intencionalmente, uma nova importação pode criar um registro separado sem substituir nenhuma das versões.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Acompanhar uma importação](/integrations/import-progress)
