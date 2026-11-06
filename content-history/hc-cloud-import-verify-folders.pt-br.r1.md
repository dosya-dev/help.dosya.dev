---
{
  "articleId": "hc-cloud-import-verify-folders",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar a estrutura das pastas importadas",
  "summary": "Valide a hierarquia importada com pontos de conferência entre origem e dosya, incluindo pastas mescladas por nome, objetos ignorados, conversões e contagens finais das tarefas.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-folders",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts. O comportamento de “Verificar a estrutura das pastas importadas” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "verificar pastas da importação da nuvem",
    "operações de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "a44337d0388b0d5c83d9b5bc8e2cdfac91da0be9c535ab52232af919d1b406ce"
}
---
Confira a estrutura das pastas após o aviso final, não durante a descoberta, pois os totais crescem ao percorrer a árvore do provedor. Use vários pontos de conferência em diferentes profundidades, em vez de confiar numa única contagem do nível superior.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para verificar pastas importadas: registrar pontos de conferência na raiz, no meio e na pasta mais profunda da origem, salvar os totais finais de concluídos, ignorados e com falha, comparar os três pontos no dosya com nomes e conversões da origem, abrir um arquivo em cada ponto e conferir o conteúdo transferido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Registre pontos de conferência na raiz, no meio e na pasta mais profunda da origem” e termina com “Abra um arquivo em cada ponto e confira o conteúdo transferido”. <a class="workflow-map-full" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Registre as raízes selecionadas na origem e a contagem dos itens diretos em pontos de conferência na raiz, em uma pasta intermediária e no ramo mais profundo relevante.
2. Aguarde **Importação concluída** ou outro aviso final e salve os números de concluídos, ignorados e com falha.
3. Abra a raiz do espaço de trabalho ativo no dosya e associe cada pasta remota selecionada à pasta criada ou reutilizada no nível superior.
4. Percorra os três pontos de conferência nas pastas importadas. Compare nomes, itens ignorados por falta de suporte e extensões de exportação de documentos nativos.
5. Abra pelo menos um arquivo em cada ponto e confira o conteúdo. Só o nome visível não comprova a integridade da transferência.
6. Investigue conflitos de nomes e políticas do espaço de trabalho para explicar arquivos ausentes antes de desconectar o provedor de nuvem ou excluir a origem.

Uma pasta selecionada é mapeada antes da descoberta de seus descendentes. Pastas não excluídas de mesmo nome sob a mesma pasta pai são reutilizadas. Datas e horas da origem no provedor são salvas quando disponíveis, mas pastas do Dropbox não as fornecem e as datas das raízes selecionadas diretamente não são transmitidas. Cartões em estado final não são mantidos como histórico na interface web.

## Resultado esperado

Cada caminho conferido na origem corresponde à pasta desejada no dosya, os arquivos compatíveis abrem e as diferenças são explicadas por conversão, itens ignorados, conflito, cancelamento ou política. Mantenha o provedor conectado até concluir essa conferência.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Acompanhar uma importação](/integrations/import-progress)
