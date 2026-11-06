---
{
  "articleId": "hc-cloud-import-test-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Importar uma pasta do provedor como teste",
  "summary": "Importe uma pasta do provedor com baixo risco para testar descoberta recursiva, conversão, permissões e regras de destino antes de uma migração maior.",
  "category": "integrations",
  "articleSlug": "cloud-import-test-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts. O comportamento de “Importar uma pasta do provedor como teste” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "pasta de teste da importação da nuvem",
    "controles do provedor de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b8de872ee1b772b52d24a329979fcae1d6549c8442a2b8b26e6dc202bf949a9b"
}
---
Uma boa pasta de teste tem alguns arquivos comuns pequenos, uma subpasta e, se for relevante, um documento nativo do provedor. Como as importações disponíveis têm como destino a raiz do espaço de trabalho ativo, dê à raiz de teste um nome único.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para importar uma pasta do provedor como teste: escolher uma pasta pequena, sem dados confidenciais e com contagem conhecida, trocar para o espaço de trabalho de destino e conferir a permissão de envio, selecionar a raiz da pasta e exigir 1 selected e workspace root, percorrer a cópia no dosya e abrir arquivos representativos antes de ampliar a importação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Escolha uma pasta pequena do provedor, sem dados confidenciais e com contagem conhecida” e termina com “Percorra a cópia no dosya e abra arquivos representativos antes de ampliar a importação”. <a class="workflow-map-full" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Crie ou escolha uma pasta do provedor sem dados confidenciais, com nome único e contagem conhecida dos itens que ela contém diretamente. Mantenha um total pequeno o bastante para conferir manualmente.
2. Troque para o espaço de trabalho desejado no dosya e confira se sua função tem a permissão `upload_files`, exigida pelas tarefas de importação da nuvem.
3. Abra a conta correspondente no provedor, confira a pasta de teste e anote cada rótulo de conversão ou linha **Não é possível importar**.
4. Volte à pasta pai, selecione a própria pasta de teste, confirme `1 selected — importing into workspace root` e escolha **Importar**.
5. Acompanhe a descoberta até a passagem de **Preparing import** para a transferência. Depois, anote os totais de itens concluídos, ignorados e com falha no aviso final.
6. Abra a nova pasta raiz no dosya, percorra o ramo aninhado e baixe ou visualize cada arquivo representativo antes de ampliar a importação.

A descoberta recursiva preserva a hierarquia remota criando ou reutilizando pastas de mesmo nome. Objetos sem suporte do provedor são ignorados. Documentos nativos exportados recebem a extensão Office ou PDF exibida. As políticas de extensões, tamanho por arquivo e armazenamento disponível do espaço de trabalho se aplicam a cada arquivo descoberto.

## Resultado esperado

A raiz de teste com nome único aparece na raiz do espaço de trabalho ativo, sua hierarquia aninhada fica intacta e cada arquivo compatível da amostra abre. Todo item ignorado ou com falha tem a causa esclarecida antes de iniciar uma importação maior.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Navegar nos arquivos do provedor](/integrations/cloud-import-browse-provider)
